import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';
import { Plus, Users, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  
  const [taskData, setTaskData] = useState({ title: '', description: '', assignedTo: '', deadline: '' });
  const [selectedMember, setSelectedMember] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`)
      ]);
      setProject(projRes.data);
      setTasks(tasksRes.data);

      if (user?.role === 'Admin') {
        const usersRes = await api.get('/auth/users');
        setAllUsers(usersRes.data);
      }
    } catch (error) {
      toast.error('Failed to load project details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', { ...taskData, projectId: id });
      toast.success('Task created');
      setIsTaskModalOpen(false);
      setTaskData({ title: '', description: '', assignedTo: '', deadline: '' });
      fetchData();
    } catch (err) {
      toast.error('Failed to create task');
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!selectedMember) return;
    try {
      const currentMembers = project.members.map(m => m._id);
      if (currentMembers.includes(selectedMember)) {
        return toast.error('User is already a member');
      }
      await api.put(`/projects/${id}/members`, { members: [...currentMembers, selectedMember] });
      toast.success('Member added');
      setIsMemberModalOpen(false);
      setSelectedMember('');
      fetchData();
    } catch (err) {
      toast.error('Failed to add member');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  if (!project) return <div className="p-8 text-center text-red-500">Project not found</div>;

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="glass-card p-6 md:p-8 mb-8 border-white/60 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-800 mb-3 tracking-tight">{project.title}</h1>
            <p className="text-slate-600 leading-relaxed max-w-3xl">{project.description}</p>
          </div>
          {isAdmin && (
            <div className="flex space-x-3">
              <button onClick={() => setIsMemberModalOpen(true)} className="flex items-center text-sm bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-2 rounded-md font-medium transition">
                <Users size={16} className="mr-1.5" /> Manage Members
              </button>
            </div>
          )}
        </div>
        
        <div className="mt-8 border-t border-slate-200/50 pt-6">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Team Members ({project.members.length})</h3>
          <div className="flex flex-wrap gap-2">
            {project.members.map(member => (
              <span key={member._id} className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-semibold bg-white/60 border border-slate-200 text-slate-700 shadow-sm">
                {member.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Project Tasks</h2>
        {isAdmin && (
          <button onClick={() => setIsTaskModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium flex items-center shadow-sm transition">
            <Plus size={18} className="mr-1" /> New Task
          </button>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="glass-card p-12 border-dashed border-2 border-slate-300 text-center text-slate-500 font-medium">
          No tasks have been created for this project yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} onStatusChange={fetchData} />
          ))}
        </div>
      )}

      {/* Task Modal */}
      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title="Create New Task">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Task Title</label>
            <input type="text" required value={taskData.title} onChange={e => setTaskData({...taskData, title: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea required value={taskData.description} onChange={e => setTaskData({...taskData, description: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Assign To</label>
            <select value={taskData.assignedTo} onChange={e => setTaskData({...taskData, assignedTo: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" required>
              <option value="">Select a member</option>
              {project.members.map(m => (
                <option key={m._id} value={m._id}>{m.name} ({m.email})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Deadline</label>
            <input type="date" value={taskData.deadline} onChange={e => setTaskData({...taskData, deadline: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
          </div>
          <div className="pt-2 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Create Task</button>
          </div>
        </form>
      </Modal>

      {/* Member Modal */}
      <Modal isOpen={isMemberModalOpen} onClose={() => setIsMemberModalOpen(false)} title="Add Team Member">
        <form onSubmit={handleAddMember} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
            <select value={selectedMember} onChange={e => setSelectedMember(e.target.value)} className="block w-full px-3 py-2 border rounded-md" required>
              <option value="">Choose user...</option>
              {allUsers.filter(u => !project.members.some(m => m._id === u._id)).map(u => (
                <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
              ))}
            </select>
          </div>
          <div className="pt-2 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Add to Project</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectDetails;

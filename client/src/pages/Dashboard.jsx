import { useState, useEffect } from 'react';
import api from '../api/axios';
import { CheckCircle, Clock, ListTodo, AlertTriangle } from 'lucide-react';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, overdue: 0 });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, tasksRes] = await Promise.all([
        api.get('/tasks/dashboard-stats'),
        api.get('/tasks/my-tasks')
      ]);
      setStats(statsRes.data);
      setTasks(tasksRes.data);
    } catch (error) {
      console.error("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-8 tracking-tight">My Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="glass-card p-6 flex items-center">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-700 mr-4 shadow-sm">
            <ListTodo size={28} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Tasks</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.total}</h3>
          </div>
        </div>
        
        <div className="glass-card p-6 flex items-center">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700 mr-4 shadow-sm">
            <CheckCircle size={28} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Completed</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.completed}</h3>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700 mr-4 shadow-sm">
            <Clock size={28} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Pending</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.pending}</h3>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-rose-100 to-rose-200 text-rose-700 mr-4 shadow-sm">
            <AlertTriangle size={28} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Overdue</p>
            <h3 className="text-3xl font-bold text-slate-800">{stats.overdue}</h3>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-800 mb-6">My Assigned Tasks</h2>
      {tasks.length === 0 ? (
        <div className="glass-card p-12 text-center text-slate-500">
          No tasks assigned to you yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} onStatusChange={fetchDashboardData} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

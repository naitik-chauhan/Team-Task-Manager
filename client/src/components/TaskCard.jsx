import { format } from 'date-fns';
import { Clock, CheckCircle, CircleDot } from 'lucide-react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const TaskCard = ({ task, onStatusChange }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle size={16} className="text-emerald-600 mr-1" />;
      case 'In Progress': return <CircleDot size={16} className="text-blue-600 mr-1" />;
      default: return <Clock size={16} className="text-slate-500 mr-1" />;
    }
  };

  const handleStatusUpdate = async (e) => {
    const newStatus = e.target.value;
    try {
      await api.put(`/tasks/${task._id}/status`, { status: newStatus });
      toast.success('Task status updated');
      if (onStatusChange) onStatusChange();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="glass-card p-6 flex flex-col h-full border-white/60 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"></div>
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-bold text-slate-800 truncate pr-2">{task.title}</h4>
        <span className={`text-xs px-3 py-1.5 rounded-full font-bold flex items-center whitespace-nowrap border shadow-sm ${getStatusColor(task.status)}`}>
          {getStatusIcon(task.status)}
          {task.status}
        </span>
      </div>
      <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">{task.description}</p>
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-200/60">
        <div className="flex items-center text-xs font-medium text-slate-500 bg-slate-100/50 px-2 py-1 rounded-md">
          <Clock size={14} className="mr-1.5 text-slate-400" />
          {task.deadline ? format(new Date(task.deadline), 'MMM dd, yyyy') : 'No deadline'}
        </div>
        
        <select 
          className="text-sm font-semibold text-slate-700 bg-white/50 border border-slate-200 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-1.5 pl-3 pr-8 transition-colors hover:bg-white"
          value={task.status}
          onChange={handleStatusUpdate}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;

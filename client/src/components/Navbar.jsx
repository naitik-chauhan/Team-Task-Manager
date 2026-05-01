import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, FolderKanban } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 glass text-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-extrabold text-2xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">TaskMaster</span>
            </div>
            <div className="hidden md:flex space-x-4">
              <Link to="/" className="hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1 transition-colors">
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </Link>
              <Link to="/projects" className="hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-1 transition-colors">
                <FolderKanban size={18} />
                <span>Projects</span>
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">{user.role}</span>
            <span className="text-sm font-semibold text-slate-700">{user.name}</span>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors flex items-center"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

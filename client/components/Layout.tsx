import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Activity, LogOut, User as UserIcon, ShieldPlus, LayoutDashboard, FileText } from 'lucide-react';
import { AuthContext } from '../App';
import { UserRole } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path ? "bg-teal-700 text-white" : "text-teal-100 hover:bg-teal-600 hover:text-white";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar / Navbar */}
      <aside className="bg-teal-800 text-white w-full md:w-64 flex-shrink-0 flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-teal-700">
          <ShieldPlus className="w-8 h-8 text-teal-300" />
          <span className="font-bold text-xl tracking-tight">VitalSync</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {!user && (
             <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/')}`}>
               <FileText className="w-5 h-5" />
               <span>Home</span>
             </Link>
          )}
          
          <Link to="/health-info" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/health-info')}`}>
            <Activity className="w-5 h-5" />
            <span>Health Hub</span>
          </Link>

          {user && (
            <Link to={user.role === UserRole.PATIENT ? "/patient/dashboard" : "/provider/dashboard"} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive(user.role === UserRole.PATIENT ? "/patient/dashboard" : "/provider/dashboard")}`}>
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
          )}
        </nav>

        {user ? (
          <div className="p-4 border-t border-teal-700">
             <div className="flex items-center gap-3 px-4 py-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center">
                    <UserIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-teal-300 truncate capitalize">{user.role}</p>
                </div>
             </div>
             <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-rose-300 hover:text-rose-100 hover:bg-rose-900/30 rounded-lg transition-colors text-sm">
               <LogOut className="w-4 h-4" />
               <span>Sign Out</span>
             </button>
          </div>
        ) : (
           <div className="p-4 border-t border-teal-700 space-y-2">
             <Link to="/login" className="block w-full text-center bg-teal-600 hover:bg-teal-500 py-2 rounded-lg text-sm font-medium transition-colors">
               Log In
             </Link>
             <Link to="/register" className="block w-full text-center bg-white text-teal-800 hover:bg-gray-100 py-2 rounded-lg text-sm font-medium transition-colors">
               Register
             </Link>
           </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

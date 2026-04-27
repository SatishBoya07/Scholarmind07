import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { logout, currentUser } = useAuth();
  const path = location.pathname;

  const getLinkClass = (targetPath) => {
    const isActive = path === targetPath || (targetPath === '/results' && path.startsWith('/results'));
    return `text-sm font-medium px-4 py-2 rounded-lg transition-all ${
      isActive
        ? 'bg-blue-600 text-white shadow-md'
        : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
    }`;
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = currentUser?.name
    ? currentUser.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-slate-200 py-4 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-blue-50 p-2 rounded-xl border border-blue-200 group-hover:border-blue-400 transition-all">
            <BookOpen className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 m-0 leading-none font-serif-title">ScholarLens</h1>
            <span className="text-[10px] text-slate-400 font-mono-tag uppercase tracking-widest">Research AI</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/results" className={getLinkClass('/results')}>Search</Link>
          <Link to="/about" className={getLinkClass('/about')}>About</Link>

          {/* User avatar + name */}
          {currentUser && (
            <div className="hidden sm:flex items-center gap-2 ml-3 pl-3 border-l border-slate-200">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
              >
                {initials}
              </div>
              <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">
                {currentUser.name.split(' ')[0]}
              </span>
            </div>
          )}

          {/* Sign Out */}
          <button
            id="navbar-logout"
            onClick={handleLogout}
            className="ml-2 flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

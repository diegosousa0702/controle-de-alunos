import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-600 grid place-items-center text-white">
              <GraduationCap size={20} />
            </div>
            <span className="font-bold text-slate-900">Agenda do Professor</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              {user.plan === 'premium' ? (
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                  <Crown size={12} /> Premium
                </span>
              ) : (
                <NavLink
                  to="/premium"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full hover:bg-brand-100"
                >
                  <Crown size={12} /> Free
                </NavLink>
              )}
              <span className="text-sm text-slate-600 hidden md:inline">{user.name}</span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2">
                Entrar
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold bg-brand-600 text-white px-3 py-2 rounded-lg hover:bg-brand-700"
              >
                Criar conta
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {children}
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Agenda do Professor — feito para professores de reforço escolar
      </footer>
    </div>
  );
}

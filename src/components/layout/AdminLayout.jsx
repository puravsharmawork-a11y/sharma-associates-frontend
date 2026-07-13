import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Wrench,
  MessageSquareQuote,
  Users,
  Inbox,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { COMPANY } from '../../utils/constants.js';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Projects', to: '/admin/projects', icon: Building2 },
  { label: 'Services', to: '/admin/services', icon: Wrench },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Team', to: '/admin/team', icon: Users },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-sand/40">
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-ink text-paper p-6">
        <div className="flex items-center gap-2 mb-10">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink font-display text-sm font-semibold">
            SA
          </span>
          <div>
            <p className="font-display text-sm font-semibold leading-tight">{COMPANY.name}</p>
            <p className="text-[11px] text-paper/50">Admin Dashboard</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-paper text-ink' : 'text-paper/70 hover:bg-paper/10 hover:text-paper'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-paper/10 pt-4 mt-4">
          <p className="text-xs text-paper/50 mb-3 truncate">{admin?.email}</p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-paper/70 hover:text-paper transition-colors"
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <div className="md:hidden flex items-center justify-between px-5 py-4 bg-ink text-paper">
          <span className="font-display text-sm font-semibold">{COMPANY.name} Admin</span>
          <button onClick={handleLogout} className="text-xs text-paper/70">
            Log out
          </button>
        </div>
        <main className="flex-1 p-5 md:p-10 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

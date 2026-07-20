import { Menu, Bell } from 'lucide-react';
import { useStore } from '../../store/useStore';

interface HeaderProps {
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
}

export function Header({ isSidebarOpen, setSidebarOpen }: HeaderProps) {
  const { user } = useStore();

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-10 sticky top-0 border-b border-slate-100">
      <div className="flex items-center gap-4">
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>
      <div className="flex items-center gap-6">
        <button className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
        </button>
        <div className="w-px h-6 bg-slate-200"></div>
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">{user?.name}</p>
            <p className="text-xs text-slate-400 font-medium capitalize">{user?.role}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 font-bold text-sm ring-2 ring-white shadow-sm group-hover:bg-brand-100 transition-colors">
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}

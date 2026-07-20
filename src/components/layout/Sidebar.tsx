import { NavLink } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  LogOut,
  CreditCard,
  Calculator,
  Monitor,
  PenTool,
  ArrowLeftRight,
  Receipt
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Settings } from 'lucide-react';

interface SidebarProps {
  isSidebarOpen: boolean;
  setSidebarOpen?: (isOpen: boolean) => void;
}

export function Sidebar({ isSidebarOpen, setSidebarOpen }: SidebarProps) {
  const { logout } = useStore();

  const navItems = [
    { type: 'header', label: 'Umum' },
    { type: 'link', to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { type: 'link', to: '/transactions', icon: Receipt, label: 'Transaksi' },
    { type: 'link', to: '/customers', icon: Users, label: 'Klien / Pelanggan' },
    { type: 'header', label: 'Bahan Baku' },
    { type: 'link', to: '/materials', icon: Package, label: 'Bahan Baku' },
    { type: 'link', to: '/in-out', icon: ArrowLeftRight, label: 'In / Out' },
    { type: 'link', to: '/suppliers', icon: Users, label: 'Supplier' },
    { type: 'header', label: 'Asset' },
    { type: 'link', to: '/employees', icon: Users, label: 'Karyawan' },
    { type: 'link', to: '/assets', icon: Monitor, label: 'Alat & Gudang' },
    { type: 'header', label: 'Alat Bantu' },
    { type: 'link', to: '/projects', icon: PenTool, label: 'Estimasi Proyek' },
    { type: 'link', to: '/costing', icon: Calculator, label: 'Inventory Costing' },
    { type: 'header', label: 'Pengaturan' },
    { type: 'link', to: '/settings', icon: Settings, label: 'Pengaturan' },
  ];

  return (
    <aside className={cn(
      "bg-white border-r border-slate-100 text-slate-600 transition-all duration-300 flex flex-col z-30 shadow-sm fixed inset-y-0 left-0 lg:static",
      isSidebarOpen ? "translate-x-0 w-72" : "-translate-x-full lg:translate-x-0 lg:w-20"
    )}>
      <div className={cn("flex flex-col justify-center border-b border-slate-100 w-full", isSidebarOpen ? "h-24 px-6 items-start" : "h-20 px-0 items-center")}>
        <div className={cn("flex flex-col items-start transition-all", isSidebarOpen ? "opacity-100" : "opacity-0 w-0 h-0 overflow-hidden lg:hidden")}>
          <span className="font-display font-bold text-2xl tracking-tight text-slate-900 leading-none mb-1.5">
            G-ERP
          </span>
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-tight text-left">
            Galaksi Enterprise
          </span>
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-tight text-left">
            Resource Planning
          </span>
        </div>
        {!isSidebarOpen && <span className="font-display font-bold text-xl text-slate-900 hidden lg:block">G</span>}
      </div>

      <nav className="flex-1 py-6 flex flex-col gap-1.5 px-4 overflow-y-auto custom-scrollbar">
        {navItems.map((item, idx) => {
          if (item.type === 'header') {
            return (
              <div key={`header-${idx}`} className={cn("px-4 mt-6 mb-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest transition-all", isSidebarOpen ? "opacity-100" : "opacity-0 w-0 hidden")}>
                {item.label}
              </div>
            );
          }
          return (
            <NavLink
              key={item.to}
              to={item.to!}
              onClick={() => {
                if (window.innerWidth < 1024 && setSidebarOpen) {
                  setSidebarOpen(false);
                }
              }}
              className={({ isActive }) => cn(
                "flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 font-medium group",
                isActive ? "bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-500/10" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
              title={item.label}
            >
              {item.icon && <item.icon className={cn("w-5 h-5 shrink-0 transition-colors", "group-hover:text-brand-500")} />}
              <span className={cn("whitespace-nowrap transition-all", isSidebarOpen ? "opacity-100" : "opacity-0 w-0 hidden lg:block")}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <button onClick={logout} className="flex items-center gap-3.5 text-slate-500 font-medium hover:text-rose-600 w-full px-4 py-3 hover:bg-rose-50 rounded-xl transition-all duration-200 group">
          <LogOut className="w-5 h-5 shrink-0 group-hover:text-rose-500 transition-colors" />
          <span className={cn("whitespace-nowrap transition-all", isSidebarOpen ? "opacity-100" : "opacity-0 w-0 hidden lg:block")}>Logout</span>
        </button>
      </div>
    </aside>
  );
}

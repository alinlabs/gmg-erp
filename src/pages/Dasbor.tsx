import { useStore } from '../store/useStore';
import { Package, AlertTriangle, TrendingUp, DollarSign, ArrowRight, PenTool } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const chartData = [
  { name: 'Jan', in: 4000, out: 2400 },
  { name: 'Feb', in: 3000, out: 1398 },
  { name: 'Mar', in: 2000, out: 9800 },
  { name: 'Apr', in: 2780, out: 3908 },
  { name: 'May', in: 1890, out: 4800 },
  { name: 'Jun', in: 2390, out: 3800 },
  { name: 'Jul', in: 3490, out: 4300 },
];

export default function Dasbor() {
  const { items, projects } = useStore();

  const totalItems = items.length;
  const lowStockItems = items.filter(i => i.stock <= i.minStock);
  const lowStock = lowStockItems.length;
  const totalValue = items.reduce((acc, item) => acc + (item.price * item.stock), 0);

  const activeProjects = projects.filter(p => p.status === 'production');

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Dashboard</h1>
        <p className="text-slate-500 mt-1">Ringkasan operasional gudang interior dan proyek produksi.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-brand-100 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
              <Package className="w-6 h-6" />
            </div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Bahan Baku</p>
          </div>
          <div className="relative">
            <p className="text-4xl font-display font-bold text-slate-900 tracking-tight">{totalItems} <span className="text-base font-sans font-medium text-slate-400 tracking-normal">SKU</span></p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-rose-100 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Stok Kritis</p>
          </div>
          <div className="relative">
            <p className={cn("text-4xl font-display font-bold tracking-tight", lowStock > 0 ? "text-rose-600" : "text-slate-900")}>{lowStock} <span className="text-base font-sans font-medium text-slate-400 tracking-normal">Item</span></p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-emerald-100 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Nilai Aset</p>
          </div>
          <div className="relative">
            <p className="text-3xl font-display font-bold text-slate-900 tracking-tight">Rp {totalValue.toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-indigo-100 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <PenTool className="w-6 h-6" />
            </div>
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Proyek Berjalan</p>
          </div>
          <div className="relative">
            <p className="text-4xl font-display font-bold text-slate-900 tracking-tight">{activeProjects.length} <span className="text-base font-sans font-medium text-slate-400 tracking-normal">Aktif</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Arus Keluar Masuk Bahan Baku</h2>
              <p className="text-sm text-slate-500 mt-1">Tren pergerakan stok 6 bulan terakhir.</p>
            </div>
          </div>
          <div className="h-80 w-full flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', padding: '12px 16px' }}
                />
                <Area type="monotone" dataKey="in" name="Barang Masuk" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorIn)" />
                <Area type="monotone" dataKey="out" name="Barang Keluar (Proyek)" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOut)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side panels */}
        <div className="space-y-6 flex flex-col">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 px-6 border-b border-rose-50 bg-rose-50/30 flex items-center justify-between">
              <h2 className="font-bold text-rose-900 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                Stok Kritis
              </h2>
              <Link to="/materials" className="text-sm font-semibold text-rose-600 hover:text-rose-700 transition-colors">
                Lihat Semua
              </Link>
            </div>
            <div className="flex-1 p-0 overflow-y-auto max-h-[180px] custom-scrollbar">
              {lowStockItems.length > 0 ? (
                <ul className="divide-y divide-slate-50">
                  {lowStockItems.map(item => (
                    <li key={item.id} className="p-4 px-6 hover:bg-slate-50/50 transition-colors group">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-slate-800 group-hover:text-slate-900">{item.name}</span>
                        <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">{item.stock} Sisa</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">Min. Stok: {item.minStock} &middot; Kategori: {item.category}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-3">
                    <Package className="w-6 h-6 text-emerald-500" />
                  </div>
                  <p className="text-slate-500 text-sm font-medium">Semua stok bahan baku aman.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col flex-1 min-h-[220px]">
            <div className="p-5 px-6 border-b border-indigo-50 bg-indigo-50/30 flex items-center justify-between">
              <h2 className="font-bold text-indigo-900 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                  <PenTool className="w-4 h-4" />
                </div>
                Proyek Berjalan
              </h2>
              <Link to="/projects" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                Detail
              </Link>
            </div>
            <div className="flex-1 p-0 overflow-y-auto max-h-[180px] custom-scrollbar">
              {activeProjects.length > 0 ? (
                <ul className="divide-y divide-slate-50">
                  {activeProjects.map(project => (
                    <li key={project.id} className="p-4 px-6 hover:bg-slate-50/50 transition-colors group">
                      <div className="font-bold text-slate-800 mb-1 truncate group-hover:text-slate-900">{project.name}</div>
                      <p className="text-xs text-slate-500 font-medium truncate flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                        Klien: {project.customerName}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                    <PenTool className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-slate-500 text-sm font-medium">Tidak ada proyek aktif.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

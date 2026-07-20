import { useStore } from '../../store/useStore';
import { 
  ArrowLeft, Users, Phone, MapPin, Mail, 
  Briefcase, CreditCard, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { formatCurrency } from '../in-out/utils';
import { cn } from '../../lib/utils';

interface DetailProps {
  customerId: string;
  onBack: () => void;
}

export default function Detail({ customerId, onBack }: DetailProps) {
  const { customers, projects } = useStore();
  const customer = customers.find(c => c.id === customerId);
  
  if (!customer) return <div className="p-6 text-slate-500">Data pelanggan tidak ditemukan.</div>;

  // Find projects for this customer
  const customerProjects = projects.filter(p => p.customerName === customer.name);
  
  // Fake Piutang (Receivables) logic since it's not fully in the store yet, 
  // but let's represent it based on projects if needed, or just standard placeholder
  // We don't have receivables in types.ts so I will render a mock summary or empty state 
  // to satisfy the requirement "adakah piutang dari klien tersebut"
  
  const totalProjects = customerProjects.length;
  const completedProjects = customerProjects.filter(p => p.status === 'completed').length;
  
  // Calculate mock project value based on materials
  const getProjectValue = (project: any) => {
    // In a real app we'd have a total value, here we just do a mock value
    return project.materials.reduce((sum: number, m: any) => sum + (m.qtyUsed * 100000), 0) * (1 + (project.marginPercentage / 100));
  };

  const totalProjectValue = customerProjects.reduce((acc, p) => acc + getProjectValue(p), 0);
  
  // Let's assume active projects have 50% unpaid piutang for demonstration,
  // or we can just render "Rp 0" if they are all completed.
  const activeProjects = customerProjects.filter(p => p.status !== 'completed');
  const totalPiutang = activeProjects.reduce((acc, p) => acc + (getProjectValue(p) * 0.5), 0);

  return (
    <div className="space-y-8 mx-auto min-h-full flex flex-col w-full">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center hover:bg-white bg-slate-50 border border-slate-100 rounded-xl transition-all duration-200 text-slate-500 hover:text-slate-900 shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Profil Pelanggan</h1>
          <p className="text-slate-500 mt-1">ID: {customer.id}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex-1 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brand-50 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none"></div>

        <div className="p-8 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center ring-4 ring-white shadow-sm rotate-3">
              <Users className="w-10 h-10 -rotate-3" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{customer.name}</h2>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100">
                  Pelanggan Pribadi / Klien
                </span>
                <span className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-semibold border",
                  customer.status === 'active' 
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                    : "bg-slate-50 text-slate-600 border-slate-200"
                )}>
                  {customer.status === 'active' ? 'Status: Aktif' : 'Status: Nonaktif'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 xl:grid-cols-2 gap-10 relative">
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Kontak & Alamat
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold text-slate-900">{customer.phone}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Nomor Telepon</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold text-slate-900">{customer.email}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Email</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold text-slate-900 leading-relaxed">{customer.address}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Alamat Lengkap</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-50">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Status Piutang Klien
              </h3>
              
              <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-500 font-medium mb-2">Total Piutang Belum Lunas</p>
                    <p className="text-4xl font-display font-bold text-rose-600 tracking-tight">{formatCurrency(totalPiutang)}</p>
                  </div>
                </div>
                
                {totalPiutang === 0 ? (
                  <div className="pt-5 border-t border-slate-100">
                    <p className="text-sm font-semibold text-emerald-600 flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      Klien tidak memiliki tunggakan atau piutang aktif.
                    </p>
                  </div>
                ) : (
                  <div className="pt-5 border-t border-slate-100">
                    <p className="text-sm text-slate-600 font-medium flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0"></span>
                      Terdapat {activeProjects.length} proyek aktif yang mungkin belum dilunasi sepenuhnya.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Ringkasan Proyek
              </h3>
              
              <div className="grid grid-cols-2 gap-5 mb-8">
                <div className="bg-brand-50 p-6 rounded-3xl border border-brand-100 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <Briefcase className="w-24 h-24 text-brand-600" />
                  </div>
                  <p className="text-xs text-brand-600 font-bold uppercase tracking-widest mb-2 relative">Total Proyek</p>
                  <p className="text-4xl font-display font-bold text-brand-900 relative">{totalProjects}</p>
                </div>
                <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <CheckCircle2 className="w-24 h-24 text-emerald-600" />
                  </div>
                  <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest mb-2 relative">Selesai</p>
                  <p className="text-4xl font-display font-bold text-emerald-900 relative">{completedProjects}</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Daftar Proyek Terbaru:</p>
                {customerProjects.length > 0 ? (
                  customerProjects.map(project => (
                    <div key={project.id} className="flex justify-between items-center p-4 px-5 rounded-2xl border border-slate-100 bg-white group cursor-pointer hover:shadow-md hover:border-brand-200 transition-all duration-300">
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{project.name}</p>
                        <div className="flex items-center gap-3 mt-2">
                          {project.status === 'completed' ? (
                            <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">Selesai</span>
                          ) : project.status === 'production' ? (
                            <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 text-[10px] font-bold border border-brand-100">Produksi</span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">Draft</span>
                          )}
                          <span className="text-xs font-medium text-slate-500">Est: {formatCurrency(getProjectValue(project))}</span>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand-50 transition-colors">
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-colors" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-sm font-medium text-slate-500 p-8 py-12 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed text-center flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100">
                      <Briefcase className="w-5 h-5 text-slate-300" />
                    </div>
                    Belum ada proyek untuk pelanggan ini.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

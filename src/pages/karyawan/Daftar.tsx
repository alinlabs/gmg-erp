import { useState } from 'react';
import { Users, Phone, Search, Plus, Mail, Briefcase } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

interface DaftarProps {
  onRowClick: (id: string) => void;
}

export default function Daftar({ onRowClick }: DaftarProps) {
  const [search, setSearch] = useState('');

  // Dummy data for employees
  const employees = [
    { id: '1', name: 'Andi Saputra', role: 'Kepala Produksi', phone: '081234567801', email: 'andi@example.com', status: 'active' },
    { id: '2', name: 'Budi Santoso', role: 'Tukang Kayu', phone: '081234567802', email: 'budi@example.com', status: 'active' },
    { id: '3', name: 'Citra Kirana', role: 'Admin Gudang', phone: '081234567803', email: 'citra@example.com', status: 'active' },
    { id: '4', name: 'Denny Sumargo', role: 'Finishing', phone: '081234567804', email: 'denny@example.com', status: 'active' },
  ];

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase()) || 
    e.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Karyawan</h1>
          <p className="text-slate-500 mt-1">Kelola data karyawan dan staf produksi.</p>
        </div>
        <Button className="shrink-0 bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-500/20 rounded-xl px-5 h-11">
          <Plus className="w-5 h-5 mr-2" />
          Tambah Karyawan
        </Button>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari Nama atau Posisi..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border-0 ring-1 ring-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm transition-shadow text-slate-700"
            />
          </div>
        </div>
        
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map(employee => (
              <div 
                key={employee.id} 
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300 flex flex-col group cursor-pointer relative overflow-hidden"
                onClick={() => onRowClick(employee.id)}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-50 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
                
                <div className="flex items-start justify-between mb-5 relative">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    <Users className="w-7 h-7" />
                  </div>
                  <span className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold border",
                    employee.status === 'active' 
                      ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  )}>
                    {employee.status === 'active' ? 'Aktif' : 'Non-aktif'}
                  </span>
                </div>
                
                <div className="relative">
                  <h3 className="text-xl font-bold text-slate-900 mb-1.5 group-hover:text-brand-600 transition-colors">{employee.name}</h3>
                  <div className="flex items-center gap-2 text-sm font-medium text-brand-600/80 mb-5">
                    <Briefcase className="w-4 h-4" />
                    {employee.role}
                  </div>
                </div>
                
                <div className="space-y-3 mt-auto pt-5 border-t border-slate-50 relative">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-slate-400" />
                    </div>
                    <span className="font-medium">{employee.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-slate-400" />
                    </div>
                    <span className="truncate">{employee.email}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredEmployees.length === 0 && (
              <div className="col-span-full py-16 text-center flex flex-col items-center bg-white rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Tidak Ditemukan</h3>
                <p className="text-slate-500">Tidak ada karyawan yang cocok dengan pencarian Anda.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

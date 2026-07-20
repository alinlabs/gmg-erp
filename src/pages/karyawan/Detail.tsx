import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, FileText, Download, Briefcase, DollarSign } from 'lucide-react';
import { Button } from '../../components/ui/Button';

interface DetailProps {
  employeeId: string;
  onBack: () => void;
}

export default function Detail({ employeeId, onBack }: DetailProps) {
  // Dummy data
  const employeeData = {
    id: employeeId,
    name: employeeId === '1' ? 'Andi Saputra' : 'Budi Santoso',
    role: employeeId === '1' ? 'Kepala Produksi' : 'Tukang Kayu',
    phone: '081234567801',
    email: 'andi@example.com',
    status: 'active',
    address: 'Jl. Merdeka No. 45, Jakarta',
    joinDate: '2023-01-15',
    salary: 5000000,
  };

  const payrollHistory = [
    { id: 'PR001', period: 'Agustus 2023', date: '2023-08-28', base: 5000000, allowance: 500000, deduction: 100000, net: 5400000, status: 'paid' },
    { id: 'PR002', period: 'Juli 2023', date: '2023-07-28', base: 5000000, allowance: 500000, deduction: 0, net: 5500000, status: 'paid' },
    { id: 'PR003', period: 'Juni 2023', date: '2023-06-28', base: 5000000, allowance: 400000, deduction: 50000, net: 5350000, status: 'paid' },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center hover:bg-white bg-slate-50 border border-slate-100 rounded-xl transition-all duration-200 text-slate-500 hover:text-slate-900 shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Profil Karyawan</h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Info Card */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-brand-50 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none"></div>
            
            <div className="p-8 pb-6 flex flex-col items-center text-center relative">
              <div className="w-28 h-28 bg-brand-50 text-brand-600 rounded-3xl flex items-center justify-center text-4xl font-display font-bold mb-5 ring-4 ring-white shadow-sm rotate-3">
                <div className="-rotate-3">{employeeData.name.charAt(0)}</div>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1.5">{employeeData.name}</h2>
              <div className="flex items-center gap-2 text-brand-600 font-medium px-4 py-1.5 rounded-xl text-sm bg-brand-50/50">
                <Briefcase className="w-4 h-4" />
                {employeeData.role}
              </div>
              <span className="mt-4 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                {employeeData.status === 'active' ? 'Aktif' : 'Non-aktif'}
              </span>
            </div>
            
            <div className="px-8 py-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-slate-400" />
                </div>
                <div className="pt-0.5">
                  <p className="text-sm font-semibold text-slate-900">{employeeData.phone}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Telepon</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-slate-400" />
                </div>
                <div className="pt-0.5">
                  <p className="text-sm font-semibold text-slate-900">{employeeData.email}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Email</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-slate-400" />
                </div>
                <div className="pt-0.5">
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">{employeeData.address}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Alamat</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-slate-400" />
                </div>
                <div className="pt-0.5">
                  <p className="text-sm font-semibold text-slate-900">{employeeData.joinDate}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Tanggal Bergabung</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 pt-2">
              <Button variant="outline" className="w-full rounded-xl h-11 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium shadow-sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profil
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <DollarSign className="w-4 h-4" />
              </div>
              Gaji Pokok
            </h3>
            <div className="text-3xl font-display font-bold text-slate-900 mb-1.5 tracking-tight">
              {formatCurrency(employeeData.salary)}
            </div>
            <p className="text-sm font-medium text-slate-500">Per Bulan</p>
          </div>
        </div>

        {/* Transactions / Payroll */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col h-full min-h-[500px]">
            <div className="p-8 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                    <FileText className="w-5 h-5" />
                  </div>
                  Riwayat Penggajian (Payroll)
                </h2>
                <p className="text-sm text-slate-500 mt-1.5 ml-13">Daftar slip gaji dan riwayat pembayaran.</p>
              </div>
              <Button className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-sm shadow-brand-500/20 px-5 h-11 shrink-0">
                Buat Slip Gaji
              </Button>
            </div>
            
            <div className="overflow-x-auto flex-1 custom-scrollbar p-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-sm">
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs">ID / Periode</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs">Tanggal</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-right">Gaji Pokok</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-right">Tunjangan</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-right">Potongan</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-right">Total Bersih</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-center">Status</th>
                    <th className="p-5 font-semibold text-slate-400 uppercase tracking-wider text-xs text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  {payrollHistory.map(payroll => (
                    <tr key={payroll.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-5">
                        <div className="font-semibold text-slate-900">{payroll.period}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{payroll.id}</div>
                      </td>
                      <td className="p-5 font-medium text-slate-600">{payroll.date}</td>
                      <td className="p-5 text-right font-medium text-slate-600">{formatCurrency(payroll.base)}</td>
                      <td className="p-5 text-right font-medium text-emerald-600">+{formatCurrency(payroll.allowance)}</td>
                      <td className="p-5 text-right font-medium text-rose-600">-{formatCurrency(payroll.deduction)}</td>
                      <td className="p-5 text-right font-bold text-slate-900">{formatCurrency(payroll.net)}</td>
                      <td className="p-5 text-center">
                        <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                          Dibayar
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <button className="w-8 h-8 mx-auto flex items-center justify-center text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors" title="Unduh Slip Gaji">
                          <Download className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  
                  {payrollHistory.length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-16 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                          <FileText className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Belum Ada Data</h3>
                        <p className="text-slate-500">Belum ada riwayat penggajian untuk karyawan ini.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

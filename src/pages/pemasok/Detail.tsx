import { useStore } from '../../store/useStore';
import { 
  ArrowLeft, Users, Phone, MapPin, Mail, 
  CreditCard, PackageCheck, Receipt, Clock 
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { formatCurrency, formatDate } from '../in-out/utils';
import { cn } from '../../lib/utils';

interface DetailProps {
  supplierId: string;
  onBack: () => void;
}

export default function Detail({ supplierId, onBack }: DetailProps) {
  const { suppliers, items, transactions, payables } = useStore();
  const supplier = suppliers.find(s => s.id === supplierId);
  
  if (!supplier) return <div className="p-6 text-slate-500">Data supplier tidak ditemukan.</div>;

  // Items supplied by this supplier
  const supplierItems = items.filter(i => i.supplierId === supplierId);
  const supplierItemIds = new Set(supplierItems.map(i => i.id));

  // Hutang (Payables) related to this supplier
  const supplierPayables = payables.filter(p => p.supplierId === supplierId);
  
  const totalUtang = supplierPayables.reduce((acc, p) => acc + (p.amount - p.paidAmount), 0);
  const totalDibayar = supplierPayables.reduce((acc, p) => acc + p.paidAmount, 0);

  // Transaction history (Inbound Purchases) for this supplier's items
  const inboundTransactions = transactions
    .filter(tx => tx.type === 'inbound' && supplierItemIds.has(tx.itemId))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Detail Supplier</h1>
          <p className="text-slate-500 mt-1">Kode: {supplier.code}</p>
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
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{supplier.name}</h2>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100">
                  Vendor / Supplier
                </span>
                <span className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-semibold border",
                  supplier.status === 'active' 
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                    : "bg-slate-50 text-slate-600 border-slate-200"
                )}>
                  {supplier.status === 'active' ? 'Status: Aktif' : 'Status: Nonaktif'}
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
                    <p className="text-sm font-semibold text-slate-900">{supplier.phone}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Nomor Telepon</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold text-slate-900">contact@{supplier.name.toLowerCase().replace(/\s+/g, '')}.com</p>
                    <p className="text-xs text-slate-500 mt-0.5">Email</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="pt-0.5">
                    <p className="text-sm font-semibold text-slate-900 leading-relaxed">Alamat lengkap kantor pusat {supplier.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Alamat</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-50">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <PackageCheck className="w-4 h-4" /> Bahan Baku Tersuplai
              </h3>
              <div className="space-y-4">
                {supplierItems.length > 0 ? (
                  supplierItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-4 px-5 rounded-2xl border border-slate-100 bg-white group hover:shadow-md hover:border-brand-200 transition-all duration-300">
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{item.name}</p>
                        <p className="text-xs font-medium text-slate-500 mt-1">SKU: {item.sku}</p>
                      </div>
                      <div className="text-right">
                        <span className="px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-sm font-medium text-slate-500 p-8 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed text-center flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100">
                      <PackageCheck className="w-5 h-5 text-slate-300" />
                    </div>
                    Belum ada bahan baku dari supplier ini.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Informasi Hutang (Utang)
              </h3>
              
              <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-500 font-medium mb-2">Total Sisa Utang</p>
                    <p className="text-4xl font-display font-bold text-rose-600 tracking-tight">{formatCurrency(totalUtang)}</p>
                  </div>
                </div>
                
                <div className="pt-5 border-t border-slate-100">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 font-medium">Total Tagihan (Histori)</span>
                    <span className="font-bold text-slate-900">{formatCurrency(totalUtang + totalDibayar)}</span>
                  </div>
                </div>
                <div className="pt-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 font-medium">Total Sudah Dibayar</span>
                    <span className="font-bold text-emerald-600">{formatCurrency(totalDibayar)}</span>
                  </div>
                </div>
              </div>

              {/* List of active payables */}
              {supplierPayables.filter(p => p.status !== 'paid').length > 0 && (
                <div className="mt-6 space-y-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tagihan Belum Lunas:</p>
                  {supplierPayables.filter(p => p.status !== 'paid').map(payable => (
                    <div key={payable.id} className="flex justify-between items-center p-4 px-5 rounded-2xl border border-rose-100 bg-rose-50/30 group hover:shadow-md hover:border-rose-200 transition-all duration-300">
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-rose-700 transition-colors">INV: {payable.invoiceNo}</p>
                        <p className="text-xs font-medium text-rose-600 flex items-center gap-1.5 mt-2">
                          <Clock className="w-3.5 h-3.5" /> Jatuh Tempo: {formatDate(payable.dueDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-rose-700">{formatCurrency(payable.amount - payable.paidAmount)}</p>
                        <p className="text-xs font-medium text-slate-500 mt-1">Total: {formatCurrency(payable.amount)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="pt-8 border-t border-slate-50">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                <Receipt className="w-4 h-4" /> Riwayat Pembelian (Inbound)
              </h3>
              <div className="space-y-4">
                {inboundTransactions.length > 0 ? (
                  inboundTransactions.slice(0, 5).map(tx => {
                    const itemName = supplierItems.find(i => i.id === tx.itemId)?.name || 'Unknown Item';
                    return (
                      <div key={tx.id} className="flex justify-between items-center p-4 px-5 rounded-2xl border border-slate-100 bg-white group hover:shadow-md hover:border-brand-200 transition-all duration-300">
                        <div>
                          <p className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{tx.referenceId}</p>
                          <p className="text-xs text-slate-600 font-medium mt-1">{itemName}</p>
                          <p className="text-xs font-medium text-slate-400 mt-2">{formatDate(tx.date)}</p>
                        </div>
                        <div className="text-right">
                          <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                            +{tx.qty} Unit
                          </span>
                          <p className="text-sm text-slate-900 font-bold mt-2">{formatCurrency(tx.unitCost * tx.qty)}</p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-sm font-medium text-slate-500 p-8 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed text-center flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100">
                      <Receipt className="w-5 h-5 text-slate-300" />
                    </div>
                    Belum ada riwayat pembelian
                  </div>
                )}
                {inboundTransactions.length > 5 && (
                  <Button variant="ghost" className="w-full text-sm font-semibold text-brand-600 hover:text-brand-700 hover:bg-brand-50 mt-2">
                    Lihat Semua Riwayat Pembelian
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


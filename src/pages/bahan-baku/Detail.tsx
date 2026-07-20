import { useStore } from '../../store/useStore';
import { ArrowLeft, Package, Box, Hash, Tag, Building2, AlertTriangle, Calculator, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { formatCurrency } from '../in-out/utils';
import { calculateInventoryValuation } from '../../lib/inventoryCosting';

interface DetailProps {
  itemId: string;
  onBack: () => void;
}

export default function Detail({ itemId, onBack }: DetailProps) {
  const { items, suppliers, transactions, costingMethod } = useStore();
  const item = items.find(i => i.id === itemId);
  
  if (!item) return <div>Data bahan baku tidak ditemukan.</div>;

  const supplier = suppliers.find(s => s.id === item.supplierId);
  const itemTransactions = transactions.filter(tx => tx.itemId === itemId);
  const { averageCost } = calculateInventoryValuation(itemTransactions, costingMethod);
  const displayCost = averageCost > 0 ? averageCost : item.price;
  
  const isLowStock = item.stock <= item.minStock;

  return (
    <div className="space-y-6 mx-auto min-h-full flex flex-col w-full">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack} className="shrink-0 text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Detail Bahan Baku</h1>
          <p className="text-slate-500">SKU: {item.sku}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center">
              <Package className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{item.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 text-xs font-bold border border-brand-200">
                  {item.category}
                </span>
                <span className="text-sm text-slate-500 flex items-center gap-1">
                  <Building2 className="w-4 h-4" /> {supplier?.name || '-'}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-500 font-medium mb-1">Status Barang</p>
              {item.status === 'active' ? (
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  Aktif Digunakan
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
                  Nonaktif
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informasi Inventaris
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Nomor SKU</p>
                    <p className="font-bold text-slate-900">{item.sku}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Tag className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Kategori</p>
                    <p className="font-bold text-slate-900">{item.category}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Box className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="text-sm text-slate-500 font-medium mb-2">Ketersediaan Stok</p>
                    <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50">
                      <div>
                        <span className="text-slate-500 text-sm">Stok Saat Ini</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xl font-bold ${isLowStock ? 'text-rose-600' : 'text-slate-900'}`}>{item.stock} Unit</span>
                          {isLowStock && (
                            <span className="px-2 py-0.5 bg-rose-100 text-rose-700 rounded text-[10px] font-bold uppercase flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> Kritis
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 text-sm">Minimal Stok</span>
                        <p className="text-lg font-medium text-slate-700 mt-1">{item.minStock} Unit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informasi Biaya (HPP)
              </h3>
              
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-600">Metode Penilaian Aktif</span>
                  </div>
                  <span className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-700">
                    {costingMethod}
                  </span>
                </div>
                
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-slate-500 font-medium mb-1">Estimasi Harga Satuan</p>
                      <p className="text-3xl font-bold text-brand-600">{formatCurrency(displayCost)}</p>
                    </div>
                    {averageCost === 0 && (
                      <p className="text-xs text-slate-500 max-w-[120px] text-right">
                        Berdasarkan harga awal (belum ada transaksi)
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 font-medium">Estimasi Nilai Persediaan</span>
                    <span className="font-bold text-slate-900">{formatCurrency(displayCost * item.stock)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Riwayat Transaksi Terakhir
              </h3>
              <div className="space-y-2">
                {itemTransactions.length > 0 ? (
                  itemTransactions.slice(0, 3).map(tx => (
                    <div key={tx.id} className="flex justify-between items-center p-3 rounded-lg border border-slate-100 bg-white">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'inbound' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                          {tx.type === 'inbound' ? '+' : '-'}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{tx.referenceId}</p>
                          <p className="text-xs text-slate-500">{new Date(tx.date).toLocaleDateString('id-ID')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${tx.type === 'inbound' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {tx.type === 'inbound' ? '+' : '-'}{tx.qty} Unit
                        </p>
                        <p className="text-xs text-slate-500">{formatCurrency(tx.unitCost)}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-slate-500 italic text-center p-4">
                    Belum ada riwayat transaksi
                  </div>
                )}
                {itemTransactions.length > 3 && (
                  <Button variant="ghost" className="w-full text-sm text-brand-600">
                    Lihat Semua Riwayat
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

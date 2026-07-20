import { useStore } from '../../store/useStore';
import { ArrowLeft, Package, User, Calendar, CreditCard, CheckCircle2, Hash } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { formatCurrency, formatDate } from './utils';

interface DetailProps {
  transactionId: string;
  onBack: () => void;
}

export default function Detail({ transactionId, onBack }: DetailProps) {
  const { transactions, items, suppliers, payables } = useStore();
  const transaction = transactions.find(t => t.id === transactionId);
  
  if (!transaction) return <div>Data transaksi tidak ditemukan.</div>;

  const item = items.find(i => i.id === transaction.itemId);
  const supplier = suppliers.find(s => s.id === item?.supplierId);
  
  // Mencari payable terkait jika ada
  const payable = payables.find(p => p.invoiceNo === transaction.referenceId && p.supplierId === supplier?.id);

  const totalCost = transaction.qty * transaction.unitCost;

  return (
    <div className="space-y-6 mx-auto min-h-full flex flex-col w-full">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack} className="shrink-0 text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Detail Transaksi</h1>
          <p className="text-slate-500">Ref ID: {transaction.referenceId}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{item?.name || 'Item Tidak Diketahui'}</h2>
              <p className="text-slate-500 text-sm">SKU: {item?.sku || '-'}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">Status Penerimaan</p>
            <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1 justify-end">
              <CheckCircle2 className="w-3.5 h-3.5" /> Diterima
            </span>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informasi Transaksi
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Nomor Referensi (PO/Invoice)</p>
                    <p className="font-bold text-slate-900">{transaction.referenceId}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Tanggal Transaksi</p>
                    <p className="font-bold text-slate-900">{formatDate(transaction.date)}</p>
                  </div>
                </div>
                {transaction.expiryDate && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Tanggal Kedaluwarsa (Expired)</p>
                      <p className="font-bold text-slate-900">{formatDate(transaction.expiryDate)}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Rincian Biaya
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Harga Satuan</span>
                  <span className="font-medium text-slate-900">{formatCurrency(transaction.unitCost)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Kuantitas Transaksi</span>
                  <span className="font-medium text-slate-900">{transaction.qty} Unit</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-slate-900">Total Biaya</span>
                  <span className="font-bold text-lg text-brand-600">{formatCurrency(totalCost)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informasi Supplier
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Nama Supplier</p>
                    <p className="font-bold text-slate-900">{supplier?.name || '-'}</p>
                    <p className="text-sm text-slate-600">{supplier?.code || '-'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Status Pembayaran
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-sm text-slate-500 font-medium">Metode & Status</p>
                      {payable ? (
                        payable.status === 'paid' ? (
                          <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-700 text-xs font-bold">Lunas (Transfer/Kredit)</span>
                        ) : payable.status === 'partial' ? (
                          <span className="px-2.5 py-1 rounded-md bg-brand-100 text-brand-700 text-xs font-bold">Bayar Sebagian (Parsial)</span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-700 text-xs font-bold">Hutang / Belum Dibayar</span>
                        )
                      ) : (
                        <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200">Lunas (Tunai/Cash)</span>
                      )}
                    </div>

                    <div className="space-y-2 bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Total Tagihan</span>
                        <span className="font-medium text-slate-900">{formatCurrency(totalCost)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Sudah Dibayar</span>
                        <span className="font-medium text-emerald-600">
                          {payable ? formatCurrency(payable.paidAmount) : formatCurrency(totalCost)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm pt-3 mt-1 border-t border-slate-200">
                        <span className="text-slate-600 font-medium">Sisa Hutang</span>
                        <span className="font-bold text-rose-600">
                          {payable ? formatCurrency(payable.amount - payable.paidAmount) : formatCurrency(0)}
                        </span>
                      </div>
                    </div>

                    {payable && payable.dueDate && payable.status !== 'paid' && (
                      <div className="mt-4 flex items-center justify-between text-sm bg-rose-50 p-3 rounded-lg border border-rose-200 text-rose-800">
                        <span className="font-medium">Jatuh Tempo:</span>
                        <span className="font-bold">{formatDate(payable.dueDate)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { calculateInventoryValuation } from '../lib/inventoryCosting';
import { Box, Calculator, DollarSign, ArrowRight, Activity, TrendingUp } from 'lucide-react';

export default function BiayaPersediaan() {
  const { items, transactions, costingMethod, setCostingMethod } = useStore();
  const [selectedItemId, setSelectedItemId] = useState<string>(items[0]?.id || '');

  const selectedItem = items.find(i => i.id === selectedItemId);
  
  const itemTransactions = useMemo(() => {
    return transactions.filter(tx => tx.itemId === selectedItemId);
  }, [transactions, selectedItemId]);

  const valuation = useMemo(() => {
    return calculateInventoryValuation(itemTransactions, costingMethod);
  }, [itemTransactions, costingMethod]);

  const { totalValue, averageCost, layers } = valuation;
  const currentStock = layers.reduce((acc, layer) => acc + layer.remainingQty, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory Costing & Valuation</h1>
          <p className="text-slate-500">Perhitungan nilai persediaan berdasarkan metode FIFO, LIFO, atau Average.</p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex-1 w-full flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 shrink-0">
            <Box className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Bahan Baku</label>
            <select
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              className="w-full sm:max-w-xs p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              {items.map(item => (
                <option key={item.id} value={item.id}>{item.sku} - {item.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="w-full md:w-auto h-px md:h-12 w-px bg-slate-200 hidden md:block"></div>
        
        <div className="flex-1 w-full flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 shrink-0">
            <Calculator className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Metode HPP</label>
            <div className="flex gap-2">
              {(["FIFO", "LIFO", "AVERAGE"] as const).map(method => (
                <button
                  key={method}
                  onClick={() => setCostingMethod(method)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border ${
                    costingMethod === method 
                      ? 'bg-purple-50 text-purple-700 border-purple-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      {selectedItem ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center gap-3 mb-2 text-slate-500">
                <Activity className="w-5 h-5 text-brand-500" />
                <span className="font-medium text-sm">Sisa Stok Fisik</span>
             </div>
             <div className="text-3xl font-bold text-slate-900">{currentStock} <span className="text-base font-normal text-slate-500">Unit</span></div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center gap-3 mb-2 text-slate-500">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                <span className="font-medium text-sm">Nilai Inventory (Total)</span>
             </div>
             <div className="text-3xl font-bold text-slate-900">Rp {Math.round(totalValue).toLocaleString('id-ID')}</div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center gap-3 mb-2 text-slate-500">
                <TrendingUp className="w-5 h-5 text-amber-500" />
                <span className="font-medium text-sm">HPP Rata-Rata</span>
             </div>
             <div className="text-3xl font-bold text-slate-900">Rp {Math.round(averageCost).toLocaleString('id-ID')}</div>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-slate-500">Pilih bahan baku untuk melihat nilai inventory.</div>
      )}

      {/* Cost Layers Breakdown */}
      {selectedItem && layers.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
             <h3 className="font-bold text-slate-900">Rincian Layer Harga ({costingMethod})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Tanggal Pembelian</th>
                  <th className="px-6 py-4">Qty Masuk</th>
                  <th className="px-6 py-4">Qty Tersisa</th>
                  <th className="px-6 py-4">Harga Beli / Unit</th>
                  <th className="px-6 py-4 text-right">Subtotal Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {layers.map((layer, idx) => (
                  <tr key={layer.id || idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">{new Date(layer.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric'})}</td>
                    <td className="px-6 py-4">{layer.qty}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{layer.remainingQty}</td>
                    <td className="px-6 py-4">Rp {Math.round(layer.unitCost).toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4 text-right font-medium text-emerald-600">
                      Rp {Math.round(layer.remainingQty * layer.unitCost).toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold border-t border-slate-200">
                <tr>
                  <td colSpan={2} className="px-6 py-4 text-right">Total:</td>
                  <td className="px-6 py-4">{currentStock}</td>
                  <td className="px-6 py-4">-</td>
                  <td className="px-6 py-4 text-right text-slate-900">Rp {Math.round(totalValue).toLocaleString('id-ID')}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
      
      {/* Transaction History */}
      {selectedItem && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
           <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
             <h3 className="font-bold text-slate-900">Riwayat Transaksi</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Referensi</th>
                  <th className="px-6 py-4">Tipe</th>
                  <th className="px-6 py-4">Qty</th>
                  <th className="px-6 py-4 text-right">Harga Unit (Masuk)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {itemTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">{new Date(tx.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric'})}</td>
                    <td className="px-6 py-4 text-brand-600">{tx.referenceId}</td>
                    <td className="px-6 py-4">
                      {tx.type === 'inbound' ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium inline-flex items-center gap-1">
                          Masuk <ArrowRight className="w-3 h-3 rotate-90" />
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-medium inline-flex items-center gap-1">
                          Keluar <ArrowRight className="w-3 h-3 -rotate-90" />
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{tx.qty}</td>
                    <td className="px-6 py-4 text-right">
                      {tx.type === 'inbound' ? `Rp ${Math.round(tx.unitCost).toLocaleString('id-ID')}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

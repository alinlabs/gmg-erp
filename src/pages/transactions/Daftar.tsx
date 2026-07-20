import { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { 
  createColumnHelper, 
  flexRender, 
  getCoreRowModel, 
  useReactTable,
  getSortedRowModel,
  SortingState,
  getFilteredRowModel,
} from '@tanstack/react-table';
import { Search, Receipt, ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';
import { formatCurrency, formatDate } from '../in-out/utils';

type TransactionRecap = {
  id: string;
  date: string;
  referenceId: string;
  description: string;
  type: 'purchase' | 'client_expense';
  amount: number;
};

const columnHelper = createColumnHelper<TransactionRecap>();

export default function Daftar() {
  const { transactions, items } = useStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const recapData = useMemo(() => {
    return transactions.map(tx => {
      const item = items.find(i => i.id === tx.itemId);
      const itemName = item ? item.name : 'Unknown Item';
      
      const isPurchase = tx.type === 'inbound';
      
      return {
        id: tx.id,
        date: tx.date,
        referenceId: tx.referenceId,
        description: isPurchase ? `Pembelian Bahan: ${itemName} (${tx.qty} Unit)` : `Pengeluaran Klien: ${itemName} (${tx.qty} Unit)`,
        type: isPurchase ? 'purchase' : 'client_expense',
        amount: tx.qty * tx.unitCost
      } as TransactionRecap;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, items]);

  const columns = useMemo(() => [
    columnHelper.accessor('date', {
      header: 'Tanggal',
      cell: info => <span className="text-slate-600 font-medium">{formatDate(info.getValue())}</span>,
    }),
    columnHelper.accessor('referenceId', {
      header: 'No. Referensi',
      cell: info => <span className="font-bold text-slate-900">{info.getValue()}</span>,
    }),
    columnHelper.accessor('description', {
      header: 'Keterangan',
      cell: info => <span className="text-slate-700">{info.getValue()}</span>,
    }),
    columnHelper.accessor('type', {
      header: 'Kategori',
      cell: info => {
        const type = info.getValue();
        return (
          <span className={cn(
            "px-2.5 py-1 rounded-md text-xs font-bold border flex items-center w-fit gap-1",
            type === 'purchase' ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-brand-50 text-brand-700 border-brand-200"
          )}>
            {type === 'purchase' ? 'Pembelian Barang' : 'Pengeluaran Klien'}
          </span>
        );
      },
    }),
    columnHelper.accessor('amount', {
      header: 'Total Biaya',
      cell: info => {
        const val = info.getValue();
        return (
          <span className="font-bold text-rose-600">
            -{formatCurrency(val)}
          </span>
        );
      },
    }),
  ], []);

  const table = useReactTable({
    data: recapData,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const totalPurchase = recapData.filter(t => t.type === 'purchase').reduce((acc, curr) => acc + curr.amount, 0);
  const totalClientExpense = recapData.filter(t => t.type === 'client_expense').reduce((acc, curr) => acc + curr.amount, 0);
  const totalAll = totalPurchase + totalClientExpense;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rekap Transaksi</h1>
          <p className="text-slate-500">Laporan pembelian barang dan pengeluaran transaksi klien.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <Receipt className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Total Keseluruhan</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{formatCurrency(totalAll)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-amber-600 mb-2">
            <ArrowDownRight className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Pembelian Barang</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{formatCurrency(totalPurchase)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-brand-600 mb-2">
            <ArrowUpRight className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Pengeluaran Klien</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{formatCurrency(totalClientExpense)}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center rounded-t-xl">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari referensi atau keterangan..." 
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
            />
          </div>
          <Button variant="outline" className="w-full sm:w-auto">
            <FileText className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id} className="px-6 py-4 whitespace-nowrap">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-200">
              {table.getRowModel().rows.map(row => (
                <tr 
                  key={row.id} 
                  className="hover:bg-slate-50 transition-colors"
                >
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
              {table.getRowModel().rows.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500">
                    Tidak ada data transaksi yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

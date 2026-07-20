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
import { InventoryTransaction } from '../../types';
import { Search, Plus, ArrowUpDown, ArrowDownLeft, ArrowUpRight, Activity, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';
import { formatCurrency, formatDate } from './utils';

const columnHelper = createColumnHelper<InventoryTransaction & { itemName: string }>();

interface DaftarProps {
  onRowClick: (id: string) => void;
}

export default function Daftar({ onRowClick }: DaftarProps) {
  const { transactions, items } = useStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const transactionData = useMemo(() => {
    return transactions
      .map(tx => ({
        ...tx,
        itemName: items.find(i => i.id === tx.itemId)?.name || 'Unknown Item'
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, items]);

  const columns = useMemo(() => [
    columnHelper.accessor('date', {
      header: ({ column }) => (
        <Button variant="ghost" size="sm" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="-ml-3">
          Tanggal <ArrowUpDown className="ml-2 w-4 h-4" />
        </Button>
      ),
      cell: info => <span className="text-slate-600 font-medium">{formatDate(info.getValue())}</span>,
    }),
    columnHelper.display({
      id: 'keterangan',
      header: 'Keterangan',
      cell: info => {
        const tx = info.row.original;
        const typeLabel = tx.type === 'inbound' ? 'Barang Masuk' : 'Barang Keluar';
        return (
          <div className="flex flex-col">
            <span className="font-bold text-slate-900">{typeLabel} - {tx.itemName}</span>
            <span className="text-sm text-slate-500 mt-1">Ref: {tx.referenceId}</span>
          </div>
        );
      },
    }),
    columnHelper.display({
      id: 'qty',
      header: 'Kuantitas',
      cell: info => {
        const tx = info.row.original;
        return (
          <span className={cn(
            "font-bold",
            tx.type === 'inbound' ? "text-emerald-600" : "text-rose-600"
          )}>
            {tx.type === 'inbound' ? '+' : '-'}{tx.qty} Unit
          </span>
        );
      },
    }),
    columnHelper.accessor('unitCost', {
      header: 'Harga Satuan',
      cell: info => <span className="text-slate-600">{formatCurrency(info.getValue())}</span>,
    }),
    columnHelper.display({
      id: 'totalCost',
      header: 'Total Biaya',
      cell: info => <span className="font-bold text-slate-900">{formatCurrency(info.row.original.qty * info.row.original.unitCost)}</span>,
    }),
  ], []);

  const table = useReactTable({
    data: transactionData,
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

  const totalInbound = transactionData.filter(tx => tx.type === 'inbound').length;
  const totalOutbound = transactionData.filter(tx => tx.type === 'outbound').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">In / Out Bahan Baku</h1>
          <p className="text-slate-500">Pencatatan riwayat masuk dan keluar bahan baku.</p>
        </div>
        <Button className="shrink-0 bg-brand-600 hover:bg-brand-700">
          <Plus className="w-5 h-5 mr-2" />
          Catat Transaksi Baru
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-brand-600 mb-2">
            <Activity className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Total Transaksi</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{transactionData.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-emerald-600 mb-2">
            <ArrowDownLeft className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Barang Masuk</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalInbound}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-rose-600 mb-2">
            <ArrowUpRight className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Barang Keluar</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalOutbound}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center rounded-t-xl">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari Ref ID, Nama Bahan..." 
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
                  onClick={() => onRowClick((row.original as InventoryTransaction).id)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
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
                    Tidak ada transaksi yang ditemukan.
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

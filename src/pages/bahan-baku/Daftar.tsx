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
import { Item, CostingMethod } from '../../types';
import { calculateInventoryValuation } from '../../lib/inventoryCosting';
import { Search, Plus, ArrowUpDown, Edit, Trash2, Package, AlertTriangle, Layers, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const columnHelper = createColumnHelper<Item>();

interface DaftarProps {
  onRowClick: (id: string) => void;
}

export default function Daftar({ onRowClick }: DaftarProps) {
  const { items, suppliers, transactions, costingMethod, setCostingMethod } = useStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const getSupplierName = (id: string) => suppliers.find(s => s.id === id)?.name || 'Unknown';

  const lowStockCount = items.filter(i => i.stock <= i.minStock).length;
  const totalCategories = new Set(items.map(i => i.category)).size;

  const columns = useMemo(() => [
    columnHelper.accessor('sku', {
      header: ({ column }) => (
        <Button variant="ghost" size="sm" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="-ml-3 font-bold">
          SKU <ArrowUpDown className="ml-2 w-4 h-4" />
        </Button>
      ),
      cell: info => <span className="font-bold text-slate-900">{info.getValue()}</span>,
    }),
    columnHelper.accessor('name', {
      header: 'Nama Bahan Baku',
      cell: info => <span className="font-medium text-slate-800">{info.getValue()}</span>,
    }),
    columnHelper.accessor('category', {
      header: 'Kategori',
      cell: info => <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 text-xs font-bold border border-brand-200">{info.getValue()}</span>,
    }),
    columnHelper.accessor('supplierId', {
      header: 'Supplier',
      cell: info => <span className="text-slate-600">{getSupplierName(info.getValue())}</span>,
    }),
    columnHelper.accessor('stock', {
      header: 'Stok (Qty)',
      cell: info => {
        const val = info.getValue();
        const min = info.row.original.minStock;
        const isLow = val <= min;
        return (
          <div className="flex items-center gap-2">
            <span className={isLow ? "text-red-600 font-bold" : "text-slate-700 font-bold"}>
              {val}
            </span>
            {isLow && <span className="px-1.5 py-0.5 rounded-sm bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wider">Kritis</span>}
          </div>
        );
      },
    }),
    columnHelper.accessor('id', {
      header: 'Est. Harga Satuan',
      cell: info => {
        const itemId = info.getValue();
        const itemTransactions = transactions.filter(tx => tx.itemId === itemId);
        const { averageCost } = calculateInventoryValuation(itemTransactions, costingMethod);
        const displayCost = averageCost > 0 ? averageCost : info.row.original.price;

        return (
          <div className="flex flex-col">
            <span className="text-slate-900 font-bold">Rp {Math.round(displayCost).toLocaleString('id-ID')}</span>
            {averageCost > 0 && <span className="text-[10px] text-slate-500 font-medium">Berdasarkan {costingMethod}</span>}
          </div>
        );
      },
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: (info) => (
        <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="icon" className="w-8 h-8 p-0 text-slate-500"><Edit className="w-4 h-4" /></Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 p-0 text-slate-500 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></Button>
        </div>
      ),
    }),
  ], [suppliers, transactions, costingMethod]);

  const table = useReactTable({
    data: items,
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

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bahan Baku</h1>
          <p className="text-slate-500">Katalog dan manajemen persediaan bahan baku interior.</p>
        </div>
        <Button className="shrink-0 bg-brand-600 hover:bg-brand-700">
          <Plus className="w-5 h-5 mr-2" />
          Tambah Bahan Baku
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-brand-600 mb-2">
            <Package className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Total Item</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{items.length} <span className="text-sm font-normal text-slate-500">SKU</span></p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-red-200 shadow-sm flex flex-col justify-center bg-red-50/50">
          <div className="flex items-center gap-3 text-red-600 mb-2">
            <AlertTriangle className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Stok Kritis</p>
          </div>
          <p className="text-3xl font-bold text-red-700">{lowStockCount} <span className="text-sm font-normal text-red-500">Item</span></p>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <Layers className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Kategori Bahan</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalCategories}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center rounded-t-xl">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari SKU, Nama Bahan Baku..." 
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              value={costingMethod}
              onChange={(e) => setCostingMethod(e.target.value as CostingMethod)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-700"
            >
              <option value="FIFO">Metode HPP: FIFO</option>
              <option value="LIFO">Metode HPP: LIFO</option>
              <option value="FEFO">Metode HPP: FEFO</option>
              <option value="AVERAGE">Metode HPP: Average</option>
            </select>
            <Button variant="outline" className="w-full sm:w-auto shrink-0 text-slate-700">
              <FileText className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id} className="px-6 py-4 whitespace-nowrap">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-200">
              {table.getRowModel().rows.map(row => (
                <tr 
                  key={row.id} 
                  onClick={() => onRowClick((row.original as Item).id)}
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
                    Tidak ada data bahan baku ditemukan.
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

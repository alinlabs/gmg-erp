import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { 
  createColumnHelper, 
  flexRender, 
  getCoreRowModel, 
  useReactTable,
  getSortedRowModel,
  SortingState,
  getFilteredRowModel,
} from '@tanstack/react-table';
import { Asset } from '../types';
import { Search, Plus, ArrowUpDown, Monitor, Wrench, Edit, Trash2, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

const columnHelper = createColumnHelper<Asset>();

export default function Aset() {
  const { assets } = useStore();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'maintenance' | 'disposed'>('all');

  const filteredAssets = useMemo(() => {
    return (assets || []).filter(a => {
      if (activeTab === 'all') return true;
      return a.status === activeTab;
    });
  }, [assets, activeTab]);

  const columns = useMemo(() => [
    columnHelper.accessor('code', {
      header: ({ column }) => (
        <Button variant="ghost" size="sm" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="-ml-3 font-bold">
          Kode Aset <ArrowUpDown className="ml-2 w-4 h-4" />
        </Button>
      ),
      cell: info => <span className="font-bold text-slate-900">{info.getValue()}</span>,
    }),
    columnHelper.accessor('name', {
      header: 'Nama Mesin / Peralatan',
      cell: info => <span className="font-medium text-slate-800">{info.getValue()}</span>,
    }),
    columnHelper.accessor('category', {
      header: 'Kategori',
      cell: info => <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">{info.getValue()}</span>,
    }),
    columnHelper.accessor('location', {
      header: 'Lokasi',
      cell: info => <span className="text-slate-600 font-medium">{info.getValue()}</span>,
    }),
    columnHelper.accessor('condition', {
      header: 'Kondisi',
      cell: info => {
        const cond = info.getValue();
        if (cond === 'Good') return <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5"/> Baik</span>;
        if (cond === 'Fair') return <span className="text-amber-600 font-bold">Wajar</span>;
        if (cond === 'Poor') return <span className="text-red-600 font-bold flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5"/> Buruk</span>;
        return <span className="text-slate-500 font-bold">Rusak</span>;
      },
    }),
    columnHelper.accessor('purchaseValue', {
      header: 'Nilai Perolehan',
      cell: info => <span className="text-slate-600">Rp {info.getValue().toLocaleString('id-ID')}</span>,
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: info => {
        const status = info.getValue();
        if (status === 'active') return <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">Aktif Beroperasi</span>;
        if (status === 'maintenance') return <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">Dalam Perbaikan</span>;
        return <span className="px-2.5 py-1 rounded-md bg-red-50 text-red-700 text-xs font-bold border border-red-200">Dihapus</span>;
      },
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: () => (
        <div className="flex items-center justify-end gap-2">
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0"><Edit className="w-4 h-4 text-slate-500" /></Button>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></Button>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: filteredAssets,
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

  const totalAssetValue = (assets || []).reduce((acc, curr) => acc + curr.purchaseValue, 0);
  const activeAssets = (assets || []).filter(a => a.status === 'active').length;
  const maintenanceAssets = (assets || []).filter(a => a.status === 'maintenance').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Aset & Mesin Produksi</h1>
          <p className="text-slate-500">Kelola inventaris mesin, peralatan, dan aset tetap gudang interior.</p>
        </div>
        <Button className="shrink-0 bg-brand-600 hover:bg-brand-700">
          <Plus className="w-5 h-5 mr-2" />
          Tambah Mesin / Aset
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-indigo-600 mb-2">
            <Monitor className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Total Nilai Aset Mesin</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">Rp {totalAssetValue.toLocaleString('id-ID')}</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-emerald-600 mb-2">
            <CheckCircle2 className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Beroperasi (Aktif)</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{activeAssets} <span className="text-sm font-normal text-slate-500">Unit</span></p>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 text-amber-600 mb-2">
            <Wrench className="w-5 h-5" />
            <p className="text-sm font-bold uppercase tracking-wider">Dalam Perbaikan</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{maintenanceAssets} <span className="text-sm font-normal text-slate-500">Unit</span></p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <div className="border-b border-slate-200">
          <div className="flex gap-6 px-6 pt-4 overflow-x-auto whitespace-nowrap">
            {(['all', 'active', 'maintenance', 'disposed'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-4 text-sm font-bold transition-colors relative",
                  activeTab === tab ? "text-brand-600" : "text-slate-500 hover:text-slate-900"
                )}
              >
                {tab === 'all' ? 'Semua Aset' : tab === 'active' ? 'Aktif Beroperasi' : tab === 'maintenance' ? 'Dalam Perbaikan' : 'Dihapus/Afkir'}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari Kode Aset, Nama Mesin..." 
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
            />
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
                <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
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
                    Tidak ada data aset mesin ditemukan.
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

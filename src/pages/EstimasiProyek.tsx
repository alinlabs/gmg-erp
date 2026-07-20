import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { Project, Item } from '../types';
import { calculateInventoryValuation } from '../lib/inventoryCosting';
import { Plus, Edit, Trash2, Box, ArrowRight, DollarSign, PenTool, Search, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

export default function EstimasiProyek() {
  const { projects, items, transactions, costingMethod } = useStore();
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [search, setSearch] = useState('');

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const getItemCostAndStock = (itemId: string) => {
    const itemTxs = transactions.filter(tx => tx.itemId === itemId);
    const valuation = calculateInventoryValuation(itemTxs, costingMethod);
    const stock = valuation.layers.reduce((acc, layer) => acc + layer.remainingQty, 0);
    return { averageCost: valuation.averageCost, stock };
  };

  const projectDetails = useMemo(() => {
    if (!selectedProject) return null;

    let totalCost = 0;
    const materialsWithDetails = selectedProject.materials.map(mat => {
      const item = items.find(i => i.id === mat.itemId);
      const { averageCost, stock } = getItemCostAndStock(mat.itemId);
      
      const unitCost = averageCost > 0 ? averageCost : (item?.price || 0); // fallback to price if no tx
      const subtotal = unitCost * mat.qtyUsed;
      totalCost += subtotal;
      
      return {
        ...mat,
        item,
        availableStock: stock,
        unitCost,
        subtotal
      };
    });

    const recommendedPrice = totalCost * (1 + selectedProject.marginPercentage / 100);

    return {
      ...selectedProject,
      materialsWithDetails,
      totalCost,
      recommendedPrice
    };
  }, [selectedProject, items, transactions, costingMethod]);

  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.customerName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Estimasi Proyek & Produksi</h1>
          <p className="text-slate-500">Kalkulasi biaya modal, ketersediaan bahan, dan harga jual proyek interior.</p>
        </div>
        <Button className="shrink-0 bg-brand-600 hover:bg-brand-700">
          <Plus className="w-5 h-5 mr-2" />
          Proyek Baru
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Left Sidebar - Project List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[600px]">
            <div className="p-4 border-b border-slate-200 bg-slate-50/50">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Cari Proyek / Klien..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filteredProjects.map(project => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl transition-all border",
                    selectedProjectId === project.id 
                      ? "bg-brand-50 border-brand-200 ring-1 ring-brand-500 shadow-sm" 
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-slate-900 truncate pr-2">{project.name}</h3>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0",
                      project.status === 'completed' ? "bg-emerald-100 text-emerald-700" :
                      project.status === 'production' ? "bg-amber-100 text-amber-700" :
                      "bg-slate-100 text-slate-700"
                    )}>
                      {project.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 truncate">
                    <Briefcase className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{project.customerName}</span>
                  </div>
                </button>
              ))}
              {filteredProjects.length === 0 && (
                 <div className="p-8 text-center flex flex-col items-center text-slate-500">
                    <Search className="w-8 h-8 mb-2 opacity-20" />
                    <p className="text-sm">Tidak ada proyek yang cocok.</p>
                 </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Content - Project Details */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          {projectDetails ? (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-6 rounded-xl text-white shadow-sm flex flex-col justify-center">
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Biaya Modal (HPP)</p>
                  <p className="text-3xl font-bold">Rp {Math.round(projectDetails.totalCost).toLocaleString('id-ID')}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-slate-300 border-t border-slate-700 pt-4">
                    <PenTool className="w-4 h-4" />
                    Berdasarkan metode HPP <span className="text-white font-bold">{costingMethod}</span>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl border border-emerald-200 shadow-sm relative overflow-hidden flex flex-col justify-center">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <DollarSign className="w-32 h-32 text-emerald-500 -mt-8 -mr-8" />
                  </div>
                  <p className="text-emerald-700 text-sm font-bold uppercase tracking-wider mb-2 relative z-10">Rekomendasi Harga Jual ({projectDetails.marginPercentage}% Margin)</p>
                  <p className="text-3xl font-bold text-slate-900 relative z-10">Rp {Math.round(projectDetails.recommendedPrice).toLocaleString('id-ID')}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-slate-600 relative z-10 border-t border-emerald-100 pt-4">
                    Estimasi Profit: <span className="font-bold text-emerald-600">Rp {Math.round(projectDetails.recommendedPrice - projectDetails.totalCost).toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Bill of Materials */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col flex-1 min-h-0">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
                  <div>
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Box className="w-5 h-5 text-brand-600" />
                      Kebutuhan Bahan (BOM)
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4 mr-2" />
                      Cari Bahan
                    </Button>
                    <Button variant="secondary" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit BOM
                    </Button>
                  </div>
                </div>
                
                <div className="overflow-x-auto flex-1">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="px-6 py-4 whitespace-nowrap">Bahan Baku</th>
                        <th className="px-6 py-4 whitespace-nowrap">Kebutuhan</th>
                        <th className="px-6 py-4 whitespace-nowrap">Stok Tersedia</th>
                        <th className="px-6 py-4 whitespace-nowrap">Sisa Stok (Est.)</th>
                        <th className="px-6 py-4 text-right whitespace-nowrap">Biaya/Unit</th>
                        <th className="px-6 py-4 text-right whitespace-nowrap">Subtotal Modal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {projectDetails.materialsWithDetails.map((mat, idx) => {
                        const estimatedRemaining = mat.availableStock - mat.qtyUsed;
                        const isShortage = estimatedRemaining < 0;
                        
                        return (
                          <tr key={idx} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-900">{mat.item?.name || 'Item Not Found'}</div>
                              <div className="text-xs text-slate-500 font-medium mt-0.5">{mat.item?.sku}</div>
                            </td>
                            <td className="px-6 py-4 font-bold text-slate-900">{mat.qtyUsed}</td>
                            <td className="px-6 py-4 font-medium">{mat.availableStock}</td>
                            <td className="px-6 py-4">
                              <span className={cn(
                                "px-2.5 py-1 rounded-md font-bold text-xs border",
                                isShortage ? "bg-red-50 text-red-700 border-red-200" : "bg-slate-100 text-slate-700 border-slate-200"
                              )}>
                                {estimatedRemaining}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">Rp {Math.round(mat.unitCost).toLocaleString('id-ID')}</td>
                            <td className="px-6 py-4 text-right font-bold text-slate-900">
                              Rp {Math.round(mat.subtotal).toLocaleString('id-ID')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot className="bg-slate-50 font-bold border-t border-slate-200 sticky bottom-0">
                      <tr>
                        <td colSpan={5} className="px-6 py-4 text-right uppercase tracking-wider text-xs text-slate-500">Total Biaya Modal:</td>
                        <td className="px-6 py-4 text-right text-lg text-slate-900">Rp {Math.round(projectDetails.totalCost).toLocaleString('id-ID')}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </>
          ) : (
             <div className="bg-white p-12 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[600px]">
                <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-6 border border-slate-100">
                  <Briefcase className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Pilih Proyek</h3>
                <p className="text-slate-500 max-w-sm">Pilih proyek dari daftar di samping untuk melihat rincian kalkulasi produksi, biaya modal, dan kebutuhan bahan baku.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Settings as SettingsIcon, User, Save } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

export default function Pengaturan() {
  const [activeTab, setActiveTab] = useState<'general' | 'account'>('general');
  const { user } = useStore();

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1>
        <p className="text-slate-500">Kelola preferensi sistem dan profil akun Anda.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col flex-1">
        <div className="border-b border-slate-200">
          <div className="flex gap-6 px-6 pt-4">
            <button
              onClick={() => setActiveTab('general')}
              className={cn(
                "pb-4 text-sm font-bold transition-colors relative flex items-center gap-2",
                activeTab === 'general' ? "text-brand-600" : "text-slate-500 hover:text-slate-900"
              )}
            >
              <SettingsIcon className="w-4 h-4" /> Umum
              {activeTab === 'general' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 rounded-t-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('account')}
              className={cn(
                "pb-4 text-sm font-bold transition-colors relative flex items-center gap-2",
                activeTab === 'account' ? "text-brand-600" : "text-slate-500 hover:text-slate-900"
              )}
            >
              <User className="w-4 h-4" /> Akun
              {activeTab === 'account' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 rounded-t-full" />
              )}
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'general' && (
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Pengaturan Perusahaan</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nama Perusahaan</label>
                    <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" defaultValue="Interior WMS" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mata Uang</label>
                    <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors bg-white">
                      <option value="IDR">Rupiah (IDR)</option>
                      <option value="USD">US Dollar (USD)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Metode HPP Default</label>
                    <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors bg-white">
                      <option value="FIFO">FIFO (First In First Out)</option>
                      <option value="LIFO">LIFO (Last In First Out)</option>
                      <option value="FEFO">FEFO (First Expire First Out)</option>
                      <option value="AVERAGE">Average Cost</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <Button className="bg-brand-600 hover:bg-brand-700">
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Perubahan
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Profil Pengguna</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm">
                      <User className="w-8 h-8" />
                    </div>
                    <Button variant="outline" size="sm">Ubah Foto</Button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                    <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" defaultValue={user?.name || "Admin WMS"} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" defaultValue={user?.email || "admin@wms.local"} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Peran Akses</label>
                    <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500" value={user?.role === 'admin' ? 'Administrator' : 'Manajer'} disabled />
                  </div>
                  <div className="pt-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password Baru</label>
                    <input type="password" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="Biarkan kosong jika tidak ingin mengubah" />
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <Button className="bg-brand-600 hover:bg-brand-700">
                  <Save className="w-4 h-4 mr-2" />
                  Perbarui Profil
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dasbor from './pages/Dasbor';
import BahanBaku from './pages/bahan-baku/Container';
import Pemasok from './pages/pemasok/Container';
import Pelanggan from './pages/pelanggan/Container';
import InOut from './pages/in-out/Container';
import Transaksi from './pages/transactions/Container';
import BiayaPersediaan from './pages/BiayaPersediaan';
import Aset from './pages/Aset';
import EstimasiProyek from './pages/EstimasiProyek';
import Karyawan from './pages/karyawan/Container';
import Pengaturan from './pages/Pengaturan';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dasbor />} />
          <Route path="transactions" element={<Transaksi />} />
          <Route path="materials" element={<BahanBaku />} />
          <Route path="suppliers" element={<Pemasok />} />
          <Route path="customers" element={<Pelanggan />} />
          <Route path="in-out" element={<InOut />} />
          <Route path="costing" element={<BiayaPersediaan />} />
          <Route path="assets" element={<Aset />} />
          <Route path="projects" element={<EstimasiProyek />} />
          <Route path="employees" element={<Karyawan />} />
          <Route path="settings" element={<Pengaturan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

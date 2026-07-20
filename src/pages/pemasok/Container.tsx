import { useState } from 'react';
import Daftar from './Daftar';
import Detail from './Detail';

export default function PemasokContainer() {
  const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(null);

  if (selectedSupplierId) {
    return (
      <Detail 
        supplierId={selectedSupplierId} 
        onBack={() => setSelectedSupplierId(null)} 
      />
    );
  }

  return <Daftar onRowClick={(id) => setSelectedSupplierId(id)} />;
}

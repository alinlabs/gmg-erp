import { useState } from 'react';
import Daftar from './Daftar';
import Detail from './Detail';

export default function PelangganContainer() {
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  if (selectedCustomerId) {
    return (
      <Detail 
        customerId={selectedCustomerId} 
        onBack={() => setSelectedCustomerId(null)} 
      />
    );
  }

  return <Daftar onRowClick={(id) => setSelectedCustomerId(id)} />;
}

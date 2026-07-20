import { useState } from 'react';
import Daftar from './Daftar';
import Detail from './Detail';

export default function BahanBakuContainer() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  if (selectedItemId) {
    return (
      <Detail 
        itemId={selectedItemId} 
        onBack={() => setSelectedItemId(null)} 
      />
    );
  }

  return <Daftar onRowClick={(id) => setSelectedItemId(id)} />;
}

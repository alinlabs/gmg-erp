import { useState, useEffect } from 'react';
import Daftar from './Daftar';
import Detail from './Detail';
import { useStore } from '../../store/useStore';

export default function TransaksiContainer() {
  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>(null);
  const { setTransactions } = useStore();

  useEffect(() => {
    fetch('/data/transaksi.json')
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error("Gagal memuat data transaksi", err));
  }, [setTransactions]);

  if (selectedTransactionId) {
    return (
      <Detail 
        transactionId={selectedTransactionId} 
        onBack={() => setSelectedTransactionId(null)} 
      />
    );
  }

  return <Daftar onRowClick={(id) => setSelectedTransactionId(id)} />;
}

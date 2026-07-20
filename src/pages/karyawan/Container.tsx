import { useState } from 'react';
import Daftar from './Daftar';
import Detail from './Detail';

export default function KaryawanContainer() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  if (selectedEmployeeId) {
    return (
      <Detail 
        employeeId={selectedEmployeeId} 
        onBack={() => setSelectedEmployeeId(null)} 
      />
    );
  }

  return <Daftar onRowClick={(id) => setSelectedEmployeeId(id)} />;
}

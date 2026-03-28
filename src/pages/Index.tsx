import { useState } from 'react';
import RoleSelection from '@/components/pos/RoleSelection';
import AppShell from '@/components/pos/AppShell';
import CashierDashboard from '@/components/pos/CashierDashboard';
import AdminDashboard from '@/components/pos/AdminDashboard';
import ManagerDashboard from '@/components/pos/ManagerDashboard';

type Role = 'cashier' | 'manager' | 'admin' | null;

const Index = () => {
  const [role, setRole] = useState<Role>(null);

  if (!role) return <RoleSelection onSelect={setRole} />;

  return (
    <AppShell currentRole={role} onRoleChange={setRole} onLogout={() => setRole(null)}>
      {role === 'cashier' && <CashierDashboard />}
      {role === 'manager' && <ManagerDashboard />}
      {role === 'admin' && <AdminDashboard />}
    </AppShell>
  );
};

export default Index;

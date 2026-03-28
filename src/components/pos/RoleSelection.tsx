import { Monitor, BarChart3, Settings } from 'lucide-react';

interface RoleSelectionProps {
  onSelect: (role: 'cashier' | 'manager' | 'admin') => void;
}

const roles = [
  { id: 'cashier' as const, title: 'Cashier POS', desc: 'Process sales & manage orders', icon: Monitor },
  { id: 'manager' as const, title: 'Manager Dashboard', desc: 'Reports & performance monitoring', icon: BarChart3 },
  { id: 'admin' as const, title: 'Admin Dashboard', desc: 'Insights, products & setup', icon: Settings },
];

const RoleSelection = ({ onSelect }: RoleSelectionProps) => (
  <div className="min-h-screen bg-surface flex items-center justify-center p-4">
    <div className="w-full max-w-3xl animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Grand Lotus Hotel</h1>
        <p className="text-muted-foreground mt-2">Point of Sale System</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className="bg-card border border-border rounded-lg p-8 flex flex-col items-center gap-4 hover:border-info hover:shadow-lg transition-all duration-200 group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center group-hover:bg-info/10 transition-colors">
              <role.icon className="w-8 h-8 text-muted-foreground group-hover:text-info transition-colors" />
            </div>
            <div className="text-center">
              <h2 className="font-semibold text-foreground">{role.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{role.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default RoleSelection;

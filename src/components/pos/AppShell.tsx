import { useState } from 'react';
import { Menu, X, Monitor, BarChart3, Settings, LogOut } from 'lucide-react';

interface AppShellProps {
  currentRole: 'cashier' | 'manager' | 'admin';
  onRoleChange: (role: 'cashier' | 'manager' | 'admin') => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const navItems = [
  { id: 'cashier' as const, title: 'Cashier POS', icon: Monitor },
  { id: 'manager' as const, title: 'Manager', icon: BarChart3 },
  { id: 'admin' as const, title: 'Admin', icon: Settings },
];

const AppShell = ({ currentRole, onRoleChange, onLogout, children }: AppShellProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`}>
        <div className="p-5 border-b border-border">
          <h1 className="font-bold text-foreground text-lg">Grand Lotus Hotel</h1>
          <p className="text-xs text-muted-foreground">POS System</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { onRoleChange(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${currentRole === item.id ? 'bg-info/10 text-info font-medium' : 'text-muted-foreground hover:bg-muted'}`}
            >
              <item.icon className="w-4 h-4" />
              {item.title}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-muted-foreground hover:bg-muted transition-colors">
            <LogOut className="w-4 h-4" />
            Switch Role
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-card border-b border-border flex items-center px-4 lg:hidden sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground">
            <Menu className="w-5 h-5" />
          </button>
          <span className="ml-3 font-semibold text-foreground text-sm">
            {navItems.find(n => n.id === currentRole)?.title}
          </span>
        </header>
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;

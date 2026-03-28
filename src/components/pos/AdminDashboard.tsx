import { useState } from 'react';
import { DollarSign, TrendingUp, AlertTriangle, Star, ShoppingBag, Plus, Pencil, Trash2, X } from 'lucide-react';
import { initialProducts, salesData7Days, type Product } from '@/data/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatPrice = (n: number) => `Rs. ${n.toLocaleString()}`;

const recentSales = [
  { id: '1', items: 'Rice & Curry ×2, Juice ×1', total: 1300, time: '2:45 PM' },
  { id: '2', items: 'Fried Rice ×1', total: 500, time: '2:30 PM' },
  { id: '3', items: 'Grilled Fish ×1, Water ×2', total: 1150, time: '2:15 PM' },
  { id: '4', items: 'Biryani ×3', total: 2250, time: '1:50 PM' },
  { id: '5', items: 'Club Sandwich ×2, Coffee ×2', total: 1400, time: '1:30 PM' },
];

const emptyProduct: Omit<Product, 'id'> = { name: '', category: 'Breakfast', brand: '', barcode: '', costPrice: 0, sellingPrice: 0, discount: 0, stock: 0, lowStockLimit: 5 };

const AdminDashboard = () => {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [showLowStock, setShowLowStock] = useState(false);
  const [form, setForm] = useState(emptyProduct);

  const lowStockProducts = products.filter(p => p.stock <= p.lowStockLimit);

  const stats = [
    { label: "Today's Sales", value: 'Rs. 42,500', icon: DollarSign, color: 'text-success', clickable: false },
    { label: "Today's Profit", value: 'Rs. 12,800', icon: TrendingUp, color: 'text-info', clickable: false },
    { label: 'Low Stock', value: String(lowStockProducts.length), icon: AlertTriangle, color: 'text-destructive', clickable: true },
    { label: 'Top Product', value: 'Rice & Curry', icon: Star, color: 'text-warning', clickable: false },
    { label: 'Recent Sales', value: '28', icon: ShoppingBag, color: 'text-info', clickable: false },
  ];

  const addProduct = () => {
    if (!form.name) return;
    setProducts(prev => [...prev, { ...form, id: Date.now().toString() }]);
    setForm(emptyProduct);
    setShowForm(false);
  };

  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  return (
    <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
      <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {stats.map(s => (
          <div
            key={s.label}
            onClick={() => s.clickable && setShowLowStock(true)}
            className={`bg-card border border-border rounded-lg p-4 ${s.clickable ? 'cursor-pointer hover:border-destructive hover:shadow-md transition-all' : ''}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <s.icon className={`w-4 h-4 ${s.color}`} />
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
            <p className="text-lg font-bold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Chart + Recent Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Daily Sales Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={salesData7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220 9% 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 9% 46%)" />
              <Tooltip formatter={(v: number) => formatPrice(v)} />
              <Bar dataKey="sales" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Sales</h3>
          <div className="space-y-2">
            {recentSales.map(s => (
              <div key={s.id} className="flex justify-between items-center bg-surface rounded-lg px-3 py-2.5">
                <div>
                  <p className="text-sm font-medium text-foreground">{s.items}</p>
                  <p className="text-xs text-muted-foreground">{s.time}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">{formatPrice(s.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Management */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Product Inventory</h3>
          <button onClick={() => setShowForm(true)} className="px-3 py-1.5 rounded-lg bg-success text-success-foreground text-sm font-medium flex items-center gap-1.5 hover:opacity-90 transition">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-muted-foreground font-medium">Product</th>
                <th className="text-left p-3 text-muted-foreground font-medium hidden sm:table-cell">Category</th>
                <th className="text-right p-3 text-muted-foreground font-medium">Price</th>
                <th className="text-right p-3 text-muted-foreground font-medium">Stock</th>
                <th className="text-right p-3 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => {
                const isLow = p.stock <= p.lowStockLimit;
                return (
                  <tr key={p.id} className={`border-b border-border last:border-0 transition ${isLow ? 'bg-destructive/5 hover:bg-destructive/10' : 'hover:bg-surface'}`}>
                    <td className="p-3">
                      <div className="flex items-center gap-2.5">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded bg-surface" />
                        )}
                        <span className={`font-medium ${isLow ? 'text-destructive' : 'text-foreground'}`}>{p.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-muted-foreground hidden sm:table-cell">{p.category}</td>
                    <td className="p-3 text-right">{formatPrice(p.sellingPrice)}</td>
                    <td className="p-3 text-right">
                      <span className={isLow ? 'text-destructive font-bold' : ''}>{p.stock}</span>
                      {isLow && <span className="ml-1.5 text-[10px] bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded font-bold">LOW</span>}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button className="p-1.5 rounded-md bg-warning/10 text-warning hover:bg-warning/20 transition"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => deleteProduct(p.id)} className="p-1.5 rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20 transition"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Modal */}
      {showLowStock && (
        <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4" onClick={() => setShowLowStock(false)}>
          <div className="bg-card rounded-xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <h3 className="font-semibold text-foreground">Low Stock Products ({lowStockProducts.length})</h3>
              </div>
              <button onClick={() => setShowLowStock(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-auto p-4 space-y-2">
              {lowStockProducts.map(p => (
                <div key={p.id} className="bg-destructive/5 border border-destructive/20 rounded-lg p-3 flex items-center gap-3">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-surface" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-destructive">{p.stock} left</p>
                    <p className="text-[10px] text-muted-foreground">Limit: {p.lowStockLimit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-card rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-semibold">Add New Product</h3>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                ['Product Name', 'name', 'text'],
                ['Category', 'category', 'text'],
                ['Brand', 'brand', 'text'],
                ['Barcode', 'barcode', 'text'],
                ['Cost Price (Rs.)', 'costPrice', 'number'],
                ['Selling Price (Rs.)', 'sellingPrice', 'number'],
                ['Discount (%)', 'discount', 'number'],
                ['Stock Quantity', 'stock', 'number'],
                ['Low Stock Limit', 'lowStockLimit', 'number'],
              ] as const).map(([label, key, type]) => (
                <div key={key} className={key === 'name' ? 'sm:col-span-2' : ''}>
                  <label className="text-xs text-muted-foreground mb-1 block">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={e => setForm(prev => ({ ...prev, [key]: type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-info/30"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="text-xs text-muted-foreground mb-1 block">Image</label>
                <div className="w-full h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                  Click to upload image
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border">
              <button onClick={addProduct} className="w-full py-2.5 rounded-lg bg-success text-success-foreground font-medium text-sm hover:opacity-90 transition">
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
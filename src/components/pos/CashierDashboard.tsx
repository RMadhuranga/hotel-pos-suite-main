import { useState, useEffect, useMemo } from 'react';
import { Search, ScanBarcode, Plus, Minus, X, ShoppingCart, Pause, FilePlus, History, CreditCard, Banknote, Printer } from 'lucide-react';
import { initialProducts, categories, type Product, type CartItem, type Bill } from '@/data/store';

const formatPrice = (n: number) => `Rs. ${n.toFixed(2)}`;

const CashierDashboard = () => {
  const [clock, setClock] = useState(new Date());
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [checkoutDiscount, setCheckoutDiscount] = useState('');
  const [lastBill, setLastBill] = useState<Bill | null>(null);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const products = useMemo(() =>
    initialProducts.filter(p =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      (search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode.includes(search))
    ), [activeCategory, search]);

  const cartTotal = cart.reduce((s, i) => s + i.sellingPrice * i.quantity, 0);
  const discountAmount = parseFloat(checkoutDiscount) || 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount);
  const changeDue = paymentMethod === 'cash' ? Math.max(0, (parseFloat(amountReceived) || 0) - finalTotal) : 0;

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id);
      if (existing) return prev.map(i => i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...p, quantity: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(i => i.id !== id));

  const holdBill = () => {
    if (cart.length === 0) return;
    const bill: Bill = { id: Date.now().toString(), items: [...cart], total: cartTotal, discount: 0, paymentMethod: 'cash', amountReceived: 0, change: 0, date: new Date().toLocaleString(), status: 'held' };
    setBills(prev => [...prev, bill]);
    setCart([]);
  };

  const restoreHeldBill = (billId: string) => {
    const bill = bills.find(b => b.id === billId);
    if (bill) {
      setCart(bill.items);
      setBills(prev => prev.filter(b => b.id !== billId));
      setShowHistory(false);
    }
  };

  const completeBill = () => {
    const bill: Bill = {
      id: Date.now().toString(), items: [...cart], total: finalTotal, discount: discountAmount,
      paymentMethod, amountReceived: parseFloat(amountReceived) || finalTotal, change: changeDue,
      date: new Date().toLocaleString(), status: 'completed'
    };
    setBills(prev => [...prev, bill]);
    setLastBill(bill);
    setCart([]);
    setShowCheckout(false);
    setShowReceipt(true);
    setAmountReceived('');
    setCheckoutDiscount('');
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-3.5rem)] lg:h-screen">
      {/* Product Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-4 py-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium text-foreground">Cashier: Janaka</span>
          <span className="text-muted-foreground hidden sm:inline">|</span>
          <span className="text-muted-foreground">25th Oct 2023</span>
          <span className="ml-auto font-mono text-info font-medium tabular-nums">
            {clock.toLocaleTimeString()}
          </span>
        </div>

        {/* Search */}
        <div className="p-4 bg-card border-b border-border flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search products or scan barcode..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-info/30 focus:border-info transition"
            />
          </div>
          <button className="p-2.5 rounded-lg border border-border bg-surface hover:bg-muted transition text-muted-foreground">
            <ScanBarcode className="w-5 h-5" />
          </button>
        </div>

        {/* Categories */}
        <div className="px-4 py-2 bg-card border-b border-border overflow-x-auto scrollbar-thin">
          <div className="flex gap-2">
            {categories.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${activeCategory === c ? 'bg-info text-info-foreground' : 'bg-surface text-muted-foreground hover:bg-muted'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-auto p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {products.map(p => (
              <button key={p.id} onClick={() => addToCart(p)}
                className="group bg-card border border-border rounded-xl p-3 text-left transition-all hover:-translate-y-0.5 hover:border-info/60 hover:shadow-lg hover:shadow-info/10">
                <div className="relative w-full aspect-[4/3] bg-surface rounded-lg overflow-hidden mb-3">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-muted/40">
                      <ShoppingCart className="w-8 h-8 text-border group-hover:text-info/40 transition" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />

                  <span className="absolute top-2 left-2 text-[10px] font-semibold text-info-foreground bg-info/90 backdrop-blur px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {p.category}
                  </span>

                  {p.stock <= p.lowStockLimit && (
                    <span className="absolute top-2 right-2 text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full shadow-sm">LOW</span>
                  )}

                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-7 h-7 rounded-full bg-info text-info-foreground flex items-center justify-center shadow-md">
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <p className="font-semibold text-sm text-foreground truncate">{p.name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-info font-bold text-sm">{formatPrice(p.sellingPrice)}</p>
                  <span className="text-[11px] text-muted-foreground bg-surface px-1.5 py-0.5 rounded">Stock {p.stock}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 truncate">Barcode: {p.barcode || 'N/A'}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile cart toggle */}
        <div className="lg:hidden border-t border-border bg-card p-3">
          <button onClick={() => setShowCart(true)}
            className="w-full py-3 rounded-lg bg-info text-info-foreground font-medium text-sm flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            View Cart ({cart.length}) — {formatPrice(cartTotal)}
          </button>
        </div>
      </div>

      {/* Cart Panel (Desktop always visible, mobile overlay) */}
      <>
        {showCart && <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setShowCart(false)} />}
        <div className={`${showCart ? 'fixed inset-y-0 right-0 z-50' : 'hidden'} lg:static lg:block w-full sm:w-80 lg:w-80 xl:w-96 bg-card border-l border-border flex flex-col`}>
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Current Order</h2>
              <button className="lg:hidden p-1 text-muted-foreground" onClick={() => setShowCart(false)}><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-auto p-3 space-y-2">
              {cart.length === 0 && <p className="text-center text-muted-foreground text-sm py-10">No items in cart</p>}
              {cart.map(item => (
                <div key={item.id} className="bg-surface rounded-lg p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{formatPrice(item.sellingPrice)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:bg-border transition"><Minus className="w-3.5 h-3.5" /></button>
                    <span className="w-7 text-center text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:bg-border transition"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <span className="text-sm font-semibold w-20 text-right">{formatPrice(item.sellingPrice * item.quantity)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-destructive/60 hover:text-destructive transition"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-4">
              <div className="flex justify-between text-lg font-bold text-foreground mb-4">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={holdBill} className="py-2.5 rounded-lg bg-warning text-warning-foreground text-sm font-medium flex items-center justify-center gap-1.5 hover:opacity-90 transition">
                  <Pause className="w-4 h-4" /> Hold
                </button>
                <button onClick={() => setCart([])} className="py-2.5 rounded-lg bg-muted text-muted-foreground text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-border transition">
                  <FilePlus className="w-4 h-4" /> New
                </button>
                <button onClick={() => setShowHistory(true)} className="py-2.5 rounded-lg bg-info text-info-foreground text-sm font-medium flex items-center justify-center gap-1.5 hover:opacity-90 transition">
                  <History className="w-4 h-4" /> History
                </button>
                <button onClick={() => { if (cart.length > 0) setShowCheckout(true); }} className="py-2.5 rounded-lg bg-success text-success-foreground text-sm font-medium flex items-center justify-center gap-1.5 hover:opacity-90 transition">
                  <CreditCard className="w-4 h-4" /> Checkout
                </button>
              </div>
            </div>
          </div>
      </>

      {/* History Modal */}
      {showHistory && (
        <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4" onClick={() => setShowHistory(false)}>
          <div className="bg-card rounded-xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-semibold">Bill History</h3>
              <button onClick={() => setShowHistory(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-auto p-4 space-y-2">
              {bills.length === 0 && <p className="text-center text-muted-foreground text-sm py-6">No bills yet</p>}
              {bills.map(b => (
                <div key={b.id} className="bg-surface rounded-lg p-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{b.items.length} items — {formatPrice(b.total)}</p>
                    <p className="text-xs text-muted-foreground">{b.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${b.status === 'held' ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                      {b.status === 'held' ? 'Held' : 'Done'}
                    </span>
                    {b.status === 'held' && (
                      <button onClick={() => restoreHeldBill(b.id)} className="text-xs px-3 py-1 rounded-md bg-info text-info-foreground font-medium hover:opacity-90 transition">
                        Restore
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4" onClick={() => setShowCheckout(false)}>
          <div className="bg-card rounded-xl shadow-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-semibold">Checkout</h3>
              <button onClick={() => setShowCheckout(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="space-y-1.5 max-h-40 overflow-auto">
                {cart.map(i => (
                  <div key={i.id} className="flex justify-between text-sm">
                    <span>{i.name} × {i.quantity}</span>
                    <span className="font-medium">{formatPrice(i.sellingPrice * i.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                <label className="text-sm text-muted-foreground">Discount (Rs.)</label>
                <input type="number" value={checkoutDiscount} onChange={e => setCheckoutDiscount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-info/30" placeholder="0.00" />
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span><span>{formatPrice(finalTotal)}</span>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Payment Method</label>
                <div className="flex gap-2">
                  {(['cash', 'card'] as const).map(m => (
                    <button key={m} onClick={() => setPaymentMethod(m)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition border ${paymentMethod === m ? 'border-info bg-info/5 text-info' : 'border-border text-muted-foreground hover:bg-muted'}`}>
                      {m === 'cash' ? <Banknote className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                      {m === 'cash' ? 'Cash' : 'Card'}
                    </button>
                  ))}
                </div>
              </div>
              {paymentMethod === 'cash' && (
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Amount Received (Rs.)</label>
                  <input type="number" value={amountReceived} onChange={e => setAmountReceived(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-info/30" placeholder="0.00" />
                  <div className="flex justify-between text-sm font-semibold text-success">
                    <span>Change Due</span>
                    <span>{formatPrice(changeDue)}</span>
                  </div>
                </div>
              )}
              <button onClick={completeBill}
                className="w-full py-3 rounded-lg bg-success text-success-foreground font-medium flex items-center justify-center gap-2 hover:opacity-90 transition">
                <Printer className="w-4 h-4" /> Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && lastBill && (
        <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4" onClick={() => setShowReceipt(false)}>
          <div className="bg-card rounded-xl shadow-xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-center border-b border-dashed border-border">
              <h2 className="text-lg font-bold text-foreground">Grand Lotus Hotel</h2>
              <p className="text-xs text-muted-foreground mt-1">No. 45, Galle Road, Colombo 03</p>
              <p className="text-xs text-muted-foreground">Tel: +94 11 234 5678</p>
            </div>
            <div className="p-4 space-y-2 border-b border-dashed border-border">
              {lastBill.items.map(i => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span>{i.name} × {i.quantity}</span>
                  <span>{formatPrice(i.sellingPrice * i.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="p-4 space-y-1 text-sm">
              {lastBill.discount > 0 && <div className="flex justify-between"><span>Discount</span><span>-{formatPrice(lastBill.discount)}</span></div>}
              <div className="flex justify-between font-bold text-base"><span>Total</span><span>{formatPrice(lastBill.total)}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Payment</span><span className="capitalize">{lastBill.paymentMethod}</span></div>
              {lastBill.paymentMethod === 'cash' && (
                <>
                  <div className="flex justify-between text-muted-foreground"><span>Received</span><span>{formatPrice(lastBill.amountReceived)}</span></div>
                  <div className="flex justify-between font-medium text-success"><span>Change</span><span>{formatPrice(lastBill.change)}</span></div>
                </>
              )}
            </div>
            <div className="p-4 text-center border-t border-dashed border-border">
              <p className="text-xs text-muted-foreground">{lastBill.date}</p>
              <p className="text-sm font-medium text-foreground mt-2">Thank You! Visit Again ✨</p>
            </div>
            <div className="p-4">
              <button onClick={() => setShowReceipt(false)} className="w-full py-2.5 rounded-lg bg-muted text-muted-foreground text-sm font-medium hover:bg-border transition">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CashierDashboard;

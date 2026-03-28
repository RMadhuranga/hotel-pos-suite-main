import { useState } from 'react';
import { DollarSign, TrendingUp, Package, AlertTriangle, FileText, X } from 'lucide-react';
import { initialProducts, salesData7Days } from '@/data/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const formatPrice = (n: number) => `Rs. ${n.toLocaleString()}`;

const lowStockProducts = initialProducts.filter(p => p.stock <= p.lowStockLimit);

const reports = [
  { name: 'Daily Sales Report' },
  { name: 'Monthly Sales Report' },
  { name: 'Profit Report' },
  { name: 'Expense Report' },
  { name: 'Stock Report' },
  { name: 'Product Performance' },
];

const reportButtonVariants = [
  'bg-success/15 text-success border border-success/30 hover:bg-success/25',
  'bg-info/15 text-info border border-info/30 hover:bg-info/25',
  'bg-warning/15 text-warning border border-warning/30 hover:bg-warning/25',
  'bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/20',
  'bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25',
  'bg-muted text-foreground border border-border hover:bg-border/70',
] as const;

const barColors = ['#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#14b8a6', '#f97316', '#ef4444'] as const;

type ReportName = (typeof reports)[number]['name'];

const ManagerDashboard = () => {
  const [showLowStock, setShowLowStock] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportName | null>(null);

  const weekSales = salesData7Days.reduce((sum, day) => sum + day.sales, 0);
  const avgDailySales = Math.round(weekSales / salesData7Days.length);
  const projectedMonthSales = avgDailySales * 30;
  const estimatedWeekProfit = Math.round(weekSales * 0.31);
  const estimatedWeekExpense = Math.round(weekSales * 0.17);
  const totalStockUnits = initialProducts.reduce((sum, p) => sum + p.stock, 0);
  const stockValue = initialProducts.reduce((sum, p) => sum + p.stock * p.costPrice, 0);

  const bestDay = salesData7Days.reduce((best, curr) => (curr.sales > best.sales ? curr : best), salesData7Days[0]);
  const peakProduct = initialProducts.reduce((best, curr) => (curr.sellingPrice > best.sellingPrice ? curr : best), initialProducts[0]);
  const highestMarginProduct = initialProducts.reduce(
    (best, curr) => (curr.sellingPrice - curr.costPrice > best.sellingPrice - best.costPrice ? curr : best),
    initialProducts[0],
  );

  const reportViews: Record<ReportName, {
    subtitle: string;
    accent: string;
    metrics: Array<{ label: string; value: string }>;
    highlights: string[];
  }> = {
    'Daily Sales Report': {
      subtitle: 'Shift-friendly view of current daily sales behavior and consistency.',
      accent: 'from-emerald-500/30 via-emerald-500/5 to-transparent border-emerald-500/300',
      metrics: [
        { label: 'Average Daily Sales', value: formatPrice(avgDailySales) },
        { label: 'Best Day', value: `${bestDay.day} • ${formatPrice(bestDay.sales)}` },
        { label: '7 Day Total', value: formatPrice(weekSales) },
      ],
      highlights: [
        'Daily trend is healthy with strong weekend uplift.',
        'Use this report for cashier target tracking and shift review.',
      ],
    },
    'Monthly Sales Report': {
      subtitle: 'Forward-looking monthly projection from your latest weekly movement.',
      accent: 'from-sky-500/20 via-sky-500/5 to-transparent border-sky-500/30',
      metrics: [
        { label: 'Projected 30 Day Sales', value: formatPrice(projectedMonthSales) },
        { label: 'Daily Run Rate', value: formatPrice(avgDailySales) },
        { label: 'Current 7 Day Base', value: formatPrice(weekSales) },
      ],
      highlights: [
        'Projection auto-adjusts from your latest 7-day trend.',
        'Great for planning monthly inventory and staffing.',
      ],
    },
    'Profit Report': {
      subtitle: 'Margin-focused snapshot to monitor contribution and profitability.',
      accent: 'from-violet-500/20 via-violet-500/5 to-transparent border-violet-500/30',
      metrics: [
        { label: 'Estimated Weekly Profit', value: formatPrice(estimatedWeekProfit) },
        { label: 'Top Margin Product', value: highestMarginProduct.name },
        { label: 'Margin on Top Product', value: formatPrice(highestMarginProduct.sellingPrice - highestMarginProduct.costPrice) },
      ],
      highlights: [
        'Estimated profit uses a fast operational margin model.',
        'Connect billed transactions for accounting-grade profitability.',
      ],
    },
    'Expense Report': {
      subtitle: 'Estimated operations expense visibility for faster cost control.',
      accent: 'from-amber-500/20 via-amber-500/5 to-transparent border-amber-500/30',
      metrics: [
        { label: 'Estimated Weekly Expenses', value: formatPrice(estimatedWeekExpense) },
        { label: 'Expense Ratio', value: '17% (estimated)' },
        { label: 'Inventory Cost Value', value: formatPrice(stockValue) },
      ],
      highlights: [
        'Expense values are projected from trend assumptions.',
        'Use for quick control alerts before monthly closing.',
      ],
    },
    'Stock Report': {
      subtitle: 'Inventory availability, risk points, and replenishment overview.',
      accent: 'from-rose-500/20 via-rose-500/5 to-transparent border-rose-500/30',
      metrics: [
        { label: 'Total Items', value: String(initialProducts.length) },
        { label: 'Units in Stock', value: String(totalStockUnits) },
        { label: 'Low Stock Alerts', value: String(lowStockProducts.length) },
      ],
      highlights: [
        'Low-stock lines should be prioritized for purchase orders.',
        'Combine this with sales trend to avoid stock-outs.',
      ],
    },
    'Product Performance': {
      subtitle: 'Product-level performance indicators across pricing and value.',
      accent: 'from-indigo-500/20 via-indigo-500/5 to-transparent border-indigo-500/30',
      metrics: [
        { label: 'Highest Price Product', value: peakProduct.name },
        { label: 'Selling Price', value: formatPrice(peakProduct.sellingPrice) },
        { label: 'Current Category Count', value: String(new Set(initialProducts.map(p => p.category)).size) },
      ],
      highlights: [
        'Use this view to evaluate pricing tiers and product spread.',
        'Identify candidates for promotions and bundle offers.',
      ],
    },
  };

  const stats = [
    { label: "Today's Sales", value: 'Rs. 42,500', icon: DollarSign, color: 'text-success', clickable: false },
    { label: "Today's Profit", value: 'Rs. 12,800', icon: TrendingUp, color: 'text-info', clickable: false },
    { label: "Month's Sales", value: 'Rs. 1,245,000', icon: DollarSign, color: 'text-success', clickable: false },
    { label: "Month's Profit", value: 'Rs. 385,000', icon: TrendingUp, color: 'text-info', clickable: false },
    { label: 'Total Products', value: '15', icon: Package, color: 'text-foreground', clickable: false },
    { label: 'Low Stock', value: String(lowStockProducts.length), icon: AlertTriangle, color: 'text-destructive', clickable: true },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
      <h1 className="text-xl font-bold text-foreground">Manager Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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

      {/* Chart */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Last 7 Days Sales Performance</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={salesData7Days}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220 9% 46%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 9% 46%)" />
            <Tooltip formatter={(v: number) => formatPrice(v)} />
            <Bar dataKey="sales" radius={[4, 4, 0, 0]}>
              {salesData7Days.map((entry, index) => (
                <Cell key={`${entry.day}-${index}`} fill={barColors[index % barColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Reports */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4">Generate Reports</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {reports.map((r, index) => (
            <button
              key={r.name}
              onClick={() => setSelectedReport(r.name)}
              className={`${reportButtonVariants[index % reportButtonVariants.length]} rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-2 transition`}
            >
              <FileText className="w-4 h-4" />
              {r.name}
            </button>
          ))}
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

      {/* Creative Report Viewer */}
      {selectedReport && (
        <div className="fixed inset-0 bg-foreground/40 z-50 flex items-center justify-center p-4" onClick={() => setSelectedReport(null)}>
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-3xl max-h-[88vh] overflow-hidden border border-border" onClick={e => e.stopPropagation()}>
            <div className={`bg-gradient-to-r ${reportViews[selectedReport].accent} border-b p-5`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Creative Report Preview</p>
                  <h3 className="text-lg font-bold text-foreground mt-1">{selectedReport}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{reportViews[selectedReport].subtitle}</p>
                </div>
                <button onClick={() => setSelectedReport(null)} className="text-muted-foreground hover:text-foreground transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-5 overflow-auto max-h-[calc(88vh-84px)]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {reportViews[selectedReport].metrics.map(metric => (
                  <div key={metric.label} className="rounded-xl border border-border bg-surface/70 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{metric.label}</p>
                    <p className="text-base font-semibold text-foreground mt-2 leading-snug">{metric.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <h4 className="text-sm font-semibold text-foreground mb-3">Key Highlights</h4>
                <div className="space-y-2">
                  {reportViews[selectedReport].highlights.map(point => (
                    <div key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-info" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button onClick={() => setSelectedReport(null)} className="px-4 py-2 rounded-lg bg-muted text-muted-foreground text-sm font-medium hover:bg-border transition">
                  Close Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard;
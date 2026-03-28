export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  barcode: string;
  costPrice: number;
  sellingPrice: number;
  discount: number;
  stock: number;
  lowStockLimit: number;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Bill {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  paymentMethod: 'cash' | 'card';
  amountReceived: number;
  change: number;
  date: string;
  status: 'held' | 'completed';
}

export const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Drinks', 'Room Service', 'Snacks'];

export const initialProducts: Product[] = [
  { id: '1', name: 'Egg Hopper Set', category: 'Breakfast', brand: 'Kitchen', barcode: '1001', costPrice: 280, sellingPrice: 450, discount: 0, stock: 50, lowStockLimit: 10, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=200&h=200&fit=crop' },
  { id: '2', name: 'String Hoppers', category: 'Breakfast', brand: 'Kitchen', barcode: '1002', costPrice: 200, sellingPrice: 350, discount: 0, stock: 40, lowStockLimit: 10, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&h=200&fit=crop' },
  { id: '3', name: 'Milk Rice Plate', category: 'Breakfast', brand: 'Kitchen', barcode: '1003', costPrice: 180, sellingPrice: 300, discount: 0, stock: 3, lowStockLimit: 5, image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=200&h=200&fit=crop' },
  { id: '4', name: 'Rice & Curry', category: 'Lunch', brand: 'Kitchen', barcode: '2001', costPrice: 350, sellingPrice: 550, discount: 0, stock: 60, lowStockLimit: 15, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop' },
  { id: '5', name: 'Fried Rice', category: 'Lunch', brand: 'Kitchen', barcode: '2002', costPrice: 320, sellingPrice: 500, discount: 0, stock: 8, lowStockLimit: 10, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop' },
  { id: '6', name: 'Noodles Special', category: 'Lunch', brand: 'Kitchen', barcode: '2003', costPrice: 300, sellingPrice: 480, discount: 0, stock: 35, lowStockLimit: 10, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop' },
  { id: '7', name: 'Grilled Fish', category: 'Dinner', brand: 'Kitchen', barcode: '3001', costPrice: 600, sellingPrice: 950, discount: 0, stock: 4, lowStockLimit: 5, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop' },
  { id: '8', name: 'Chicken Biryani', category: 'Dinner', brand: 'Kitchen', barcode: '3002', costPrice: 450, sellingPrice: 750, discount: 0, stock: 25, lowStockLimit: 8, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=200&fit=crop' },
  { id: '9', name: 'Fresh Juice', category: 'Drinks', brand: 'Bar', barcode: '4001', costPrice: 100, sellingPrice: 200, discount: 0, stock: 100, lowStockLimit: 20, image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=200&h=200&fit=crop' },
  { id: '10', name: 'Iced Coffee', category: 'Drinks', brand: 'Bar', barcode: '4002', costPrice: 120, sellingPrice: 250, discount: 0, stock: 80, lowStockLimit: 15, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=200&fit=crop' },
  { id: '11', name: 'Mineral Water', category: 'Drinks', brand: 'Bar', barcode: '4003', costPrice: 40, sellingPrice: 100, discount: 0, stock: 200, lowStockLimit: 30, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=200&fit=crop' },
  { id: '12', name: 'Club Sandwich', category: 'Room Service', brand: 'Kitchen', barcode: '5001', costPrice: 280, sellingPrice: 450, discount: 0, stock: 30, lowStockLimit: 8, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&h=200&fit=crop' },
  { id: '13', name: 'Burger Deluxe', category: 'Room Service', brand: 'Kitchen', barcode: '5002', costPrice: 350, sellingPrice: 600, discount: 0, stock: 25, lowStockLimit: 5, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
  { id: '14', name: 'Chips & Dip', category: 'Snacks', brand: 'Kitchen', barcode: '6001', costPrice: 150, sellingPrice: 280, discount: 0, stock: 40, lowStockLimit: 10, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&h=200&fit=crop' },
  { id: '15', name: 'Hot Dog', category: 'Snacks', brand: 'Kitchen', barcode: '6002', costPrice: 180, sellingPrice: 320, discount: 0, stock: 35, lowStockLimit: 8, image: 'https://images.unsplash.com/photo-1612392062126-2f2db4c62e73?w=200&h=200&fit=crop' },
];

export const salesData7Days = [
  { day: 'Mon', sales: 18500 },
  { day: 'Tue', sales: 22300 },
  { day: 'Wed', sales: 19800 },
  { day: 'Thu', sales: 25100 },
  { day: 'Fri', sales: 31200 },
  { day: 'Sat', sales: 28700 },
  { day: 'Sun', sales: 24500 },
];

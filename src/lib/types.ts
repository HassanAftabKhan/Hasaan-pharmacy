export type Role = 'Admin' | 'Cashier' | 'Staff';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  status: 'Active' | 'Inactive';
}

export interface Medicine {
  id: string;
  name: string;
  generic_name: string;
  category_id?: string;
  manufacturer: string;
  purchase_price: number;
  selling_price: number;
  stock: number;
  min_stock_level: number;
  expiry_date: string;
  barcode: string;
  rack_location: string;
  supplier_id?: string;
  created_at?: string;
  // Included fields via joins
  category_name?: string;
}

export interface SaleItem {
  id?: string;
  sale_id?: string;
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Sale {
  id: string;
  invoice_number: string;
  cashier_id: string;
  subtotal: number;
  discount: number;
  tax: number;
  total_amount: number;
  payment_method: 'Cash' | 'Card';
  created_at: string;
  items?: SaleItem[];
}

export interface DashboardAnalytics {
  totalSalesToday: number;
  netProfitToday: number;
  totalInventoryValue: number;
  lowStockCount: number;
  expiringCount: number;
  recentSales: Sale[];
  salesTrend: { name: string; total: number }[];
}

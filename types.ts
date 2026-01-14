
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager';
  avatar?: string;
}

export interface Product {
  id: string;
  description: string;
  value: number;
  costValue: number;
  unit: string;
  stock: number;
  ncm: string;
  cfop: string;
  sku: string;
  color: string;
  images: string[];
  createdAt: string;
}

export interface Sale {
  id: string;
  customerName: string;
  total: number;
  items: number;
  status: 'completed' | 'pending' | 'cancelled';
  date: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalSales: number;
  totalProducts: number;
  activeUsers: number;
}

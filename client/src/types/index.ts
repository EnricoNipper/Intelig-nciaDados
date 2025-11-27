// Tipos de empresas
export type BusinessType = 'mercado-completo' | 'mercado-express' | 'oficina';

// Usuário
export interface User {
  id: number;
  name: string;
  email: string;
  businessType: BusinessType;
  businessName: string;
  createdAt: string;
}

// Venda
export interface Sale {
  id: number;
  userId: number;
  date: string;
  product: string;
  category: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  waste?: number; // Para perecíveis
  createdAt: string;
}

// Estoque
export interface Stock {
  id: number;
  userId: number;
  product: string;
  category: string;
  quantity: number;
  minQuantity: number;
  unitCost: number;
  expirationDate?: string;
  lastUpdated: string;
}

// Cliente (para oficina)
export interface Customer {
  id: number;
  userId: number;
  name: string;
  phone: string;
  vehicle?: string;
  lastService?: string;
  nextService?: string;
  createdAt: string;
}

// Serviço (para oficina)
export interface Service {
  id: number;
  userId: number;
  customerId: number;
  description: string;
  date: string;
  cost: number;
  parts: string[];
  nextServiceDate?: string;
  createdAt: string;
}

// Desperdício
export interface Waste {
  id: number;
  userId: number;
  product: string;
  category: string;
  quantity: number;
  reason: string;
  date: string;
  estimatedLoss: number;
  createdAt: string;
}

// Análise ABC
export interface ABCAnalysis {
  product: string;
  totalRevenue: number;
  percentage: number;
  classification: 'A' | 'B' | 'C';
}

// Dashboard Stats
export interface DashboardStats {
  totalSales: number;
  totalRevenue: number;
  totalWaste: number;
  topProducts: Array<{ product: string; revenue: number }>;
  salesByDay: Array<{ day: string; sales: number }>;
  wasteByCategory: Array<{ category: string; waste: number }>;
  stockAlerts: Stock[];
}

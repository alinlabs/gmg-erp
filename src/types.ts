export type Role = "admin" | "manager";
export type CostingMethod = "FIFO" | "LIFO" | "AVERAGE" | "FEFO";

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  status: "active" | "inactive";
}

export interface Item {
  id: string;
  sku: string;
  name: string;
  category: string;
  supplierId: string;
  stock: number;
  minStock: number;
  price: number; // Current default/selling price
  status: "active" | "inactive";
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  phone: string;
  status: "active" | "inactive";
}

export interface Payable {
  id: string;
  supplierId: string;
  invoiceNo: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: "unpaid" | "partial" | "paid";
}

export interface Asset {
  id: string;
  code: string;
  name: string;
  category: "Vehicle" | "Equipment" | "Furniture" | "IT" | "Other";
  purchaseDate: string;
  purchaseValue: number;
  condition: "Good" | "Fair" | "Poor" | "Broken";
  location: string;
  status: "active" | "maintenance" | "disposed";
}

export interface ProjectMaterial {
  itemId: string;
  qtyUsed: number;
}

export interface Project {
  id: string;
  name: string;
  customerName: string;
  materials: ProjectMaterial[];
  marginPercentage: number;
  status: "draft" | "production" | "completed";
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: "inbound" | "outbound";
  qty: number;
  unitCost: number; // Cost per unit at the time of transaction
  date: string;
  referenceId: string; // e.g., Invoice No or PO No
  expiryDate?: string; // For FEFO
}

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, Item, Supplier, Payable, InventoryTransaction, CostingMethod, Asset, Project, Customer } from "../types";

interface AppState {
  user: User | null;
  items: Item[];
  suppliers: Supplier[];
  customers: Customer[];
  payables: Payable[];
  transactions: InventoryTransaction[];
  assets: Asset[];
  projects: Project[];
  costingMethod: CostingMethod;
  setCostingMethod: (method: CostingMethod) => void;
  login: (user: User) => void;
  logout: () => void;
  addItem: (item: Item) => void;
  updateItem: (id: string, item: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  addTransaction: (tx: InventoryTransaction) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  setTransactions: (transactions: InventoryTransaction[]) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: { id: "1", name: "Admin WMS", role: "admin", email: "admin@wms.local" },
      costingMethod: "FIFO",
      setCostingMethod: (method) => set({ costingMethod: method }),
      customers: [
        { id: "1", name: "Bpk. Budi Santoso", phone: "081234567890", email: "budi@example.com", address: "Jl. Sudirman No. 12, Jakarta", status: "active" },
        { id: "2", name: "Ibu Rina Wijaya", phone: "081987654321", email: "rina@example.com", address: "Jl. Thamrin No. 9, Jakarta", status: "active" },
        { id: "3", name: "PT. Maju Mundur", phone: "021-5554443", email: "procurement@majumundur.co.id", address: "Kawasan Industri Pulo Gadung", status: "active" },
      ],
      items: [
        { id: "1", sku: "MDF-18HMR", name: "MDF 18mm Hijau (HMR) 122x244cm", category: "Papan Panel", supplierId: "1", stock: 45, minStock: 20, price: 285000, status: "active" },
        { id: "2", sku: "PLY-15MM", name: "Plywood 15mm 122x244cm", category: "Papan Panel", supplierId: "1", stock: 60, minStock: 30, price: 215000, status: "active" },
        { id: "3", sku: "HPL-T1218", name: "HPL Taco TH 1218 FC", category: "Pelapis (Finishing)", supplierId: "2", stock: 15, minStock: 10, price: 175000, status: "active" },
        { id: "4", sku: "LEM-TC10K", name: "Lem Kuning Taco 10kg", category: "Perekat & Kimia", supplierId: "2", stock: 8, minStock: 5, price: 450000, status: "active" },
        { id: "5", sku: "EDG-PVC22", name: "Edging PVC 22mm x 1mm (Roll)", category: "Pelapis (Finishing)", supplierId: "2", stock: 12, minStock: 5, price: 95000, status: "active" },
        { id: "6", sku: "HGW-ESSC", name: "Engsel Sendok Soft Close", category: "Hardware & Aksesoris", supplierId: "3", stock: 250, minStock: 100, price: 8500, status: "active" },
        { id: "7", sku: "HGW-RLDT45", name: "Rel Laci Double Track 45cm", category: "Hardware & Aksesoris", supplierId: "3", stock: 85, minStock: 40, price: 28000, status: "active" },
      ],
      suppliers: [
        { id: "1", code: "SUP-001", name: "PT. Panelindo Makmur", phone: "081122334455", status: "active" },
        { id: "2", code: "SUP-002", name: "CV. Taco Anugerah", phone: "089988776655", status: "active" },
        { id: "3", code: "SUP-003", name: "Sumber Hardware", phone: "085544332211", status: "active" },
      ],
      payables: [
        { id: "1", supplierId: "1", invoiceNo: "INV-2023-001", amount: 15000000, paidAmount: 5000000, dueDate: "2023-12-31", status: "partial" },
        { id: "2", supplierId: "2", invoiceNo: "INV-2023-002", amount: 8500000, paidAmount: 8500000, dueDate: "2023-11-15", status: "paid" },
      ],
      assets: [
        { id: "1", code: "AST-001", name: "Mesin Potong Kayu (Table Saw)", category: "Equipment", purchaseDate: "2022-05-10", purchaseValue: 45000000, condition: "Good", location: "Area Produksi Kayu", status: "active" },
        { id: "2", code: "AST-002", name: "Mesin Edge Banding Otomatis", category: "Equipment", purchaseDate: "2023-01-15", purchaseValue: 125000000, condition: "Good", location: "Area Finishing", status: "active" },
        { id: "3", code: "AST-003", name: "Air Compressor 3HP", category: "Equipment", purchaseDate: "2023-06-20", purchaseValue: 5500000, condition: "Fair", location: "Area Finishing", status: "active" },
        { id: "4", code: "AST-004", name: "Mesin Bor Duduk (Drill Press)", category: "Equipment", purchaseDate: "2021-11-05", purchaseValue: 3500000, condition: "Poor", location: "Area Perakitan", status: "maintenance" },
      ],
      transactions: [
        // MDF
        { id: "tx1", itemId: "1", type: "inbound", qty: 50, unitCost: 280000, date: "2023-10-01T10:00:00Z", referenceId: "INV-001" },
        { id: "tx2", itemId: "1", type: "inbound", qty: 20, unitCost: 285000, date: "2023-10-15T10:00:00Z", referenceId: "INV-002" },
        { id: "tx3", itemId: "1", type: "outbound", qty: 25, unitCost: 0, date: "2023-10-20T10:00:00Z", referenceId: "OUT-001" }, 
        
        // HPL
        { id: "tx4", itemId: "3", type: "inbound", qty: 20, unitCost: 170000, date: "2023-10-05T10:00:00Z", referenceId: "INV-003" },
        { id: "tx5", itemId: "3", type: "inbound", qty: 10, unitCost: 175000, date: "2023-10-18T10:00:00Z", referenceId: "INV-004" },
        { id: "tx6", itemId: "3", type: "outbound", qty: 15, unitCost: 0, date: "2023-10-22T10:00:00Z", referenceId: "OUT-002" },

        // Lem Taco
        { id: "tx7", itemId: "4", type: "inbound", qty: 10, unitCost: 450000, date: "2023-10-05T10:00:00Z", referenceId: "INV-003" },
        { id: "tx8", itemId: "4", type: "outbound", qty: 2, unitCost: 0, date: "2023-10-22T10:00:00Z", referenceId: "OUT-002" },
      ],
      projects: [
        {
          id: "p1",
          name: "Kitchen Set Minimalis 3 Meter",
          customerName: "Bpk. Budi Santoso",
          marginPercentage: 40,
          status: "production",
          materials: [
             { itemId: "2", qtyUsed: 6 }, // 6 lembar plywood
             { itemId: "3", qtyUsed: 5 }, // 5 lembar HPL
             { itemId: "4", qtyUsed: 1 }, // 1 blek lem taco
             { itemId: "5", qtyUsed: 2 }, // 2 roll edging
             { itemId: "6", qtyUsed: 16 }, // 16 engsel sendok
             { itemId: "7", qtyUsed: 6 }, // 6 pasang rel laci
          ]
        },
        {
          id: "p2",
          name: "Lemari Pakaian Custom 4 Pintu",
          customerName: "Ibu Rina Wijaya",
          marginPercentage: 35,
          status: "draft",
          materials: [
             { itemId: "1", qtyUsed: 8 }, // 8 lembar MDF
             { itemId: "3", qtyUsed: 6 }, // 6 lembar HPL
             { itemId: "4", qtyUsed: 1 }, // 1 blek lem taco
             { itemId: "5", qtyUsed: 3 }, // 3 roll edging
             { itemId: "6", qtyUsed: 20 }, // 20 engsel sendok
          ]
        }
      ],
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
      updateItem: (id, item) => set((state) => ({ items: state.items.map(i => i.id === id ? { ...i, ...item } : i) })),
      deleteItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
      addTransaction: (tx) => set((state) => ({ transactions: [...state.transactions, tx] })),
      addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
      updateProject: (id, project) => set((state) => ({ projects: state.projects.map(p => p.id === id ? { ...p, ...project } : p) })),
      setTransactions: (transactions) => set({ transactions }),
    }),
    {
      name: "wms-storage-v2",
    }
  )
);

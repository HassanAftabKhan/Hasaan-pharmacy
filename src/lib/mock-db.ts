import { User, Medicine, Sale, Supplier } from './types';

// This is an in-memory database to mock actual DB queries for the MVP.
// It allows the frontend to be fully functional before connecting to Supabase.
export const mockDb = {
  users: [
    { id: '1', email: 'admin@pharmsync.com', name: 'Admin User', role: 'Admin' },
    { id: '2', email: 'cashier@pharmsync.com', name: 'John Cashier', role: 'Cashier' },
  ] as User[],

  medicines: [
    {
      id: "MED-001", name: "Panadol Advance", genericName: "Paracetamol", category: "Painkiller",
      manufacturer: "GSK", purchasePrice: 1.50, sellingPrice: 2.50, stock: 1450,
      minStockLevel: 100, expiryDate: "2026-12-01", barcode: "1234567890", rackLocation: "A1"
    },
    {
      id: "MED-002", name: "Augmentin 625mg", genericName: "Amoxicillin", category: "Antibiotic",
      manufacturer: "GSK", purchasePrice: 10.00, sellingPrice: 15.00, stock: 12,
      minStockLevel: 20, expiryDate: "2024-06-15", barcode: "1234567891", rackLocation: "B2"
    },
    {
      id: "MED-003", name: "Zyrtec", genericName: "Cetirizine", category: "Antihistamine",
      manufacturer: "Johnson & Johnson", purchasePrice: 5.00, sellingPrice: 8.00, stock: 430,
      minStockLevel: 50, expiryDate: "2025-11-20", barcode: "1234567892", rackLocation: "C1"
    },
    {
      id: "MED-004", name: "Glucophage", genericName: "Metformin", category: "Anti-diabetic",
      manufacturer: "Merck", purchasePrice: 3.50, sellingPrice: 5.50, stock: 0,
      minStockLevel: 30, expiryDate: "2026-01-10", barcode: "1234567893", rackLocation: "D4"
    },
    {
      id: "MED-005", name: "Lipitor", genericName: "Atorvastatin", category: "Cholesterol",
      manufacturer: "Pfizer", purchasePrice: 15.00, sellingPrice: 22.00, stock: 210,
      minStockLevel: 40, expiryDate: "2026-08-05", barcode: "1234567894", rackLocation: "E2"
    }
  ] as Medicine[],

  sales: [
    {
      id: "SALE-001", invoiceNumber: "INV-001", cashierId: "2", subtotal: 40.00,
      discount: 0, tax: 5.00, totalAmount: 45.00, paymentMethod: "Cash",
      items: [
        { id: "SI-1", medicineId: "MED-001", medicineName: "Panadol Advance", quantity: 2, unitPrice: 2.50, totalPrice: 5.00 },
        { id: "SI-2", medicineId: "MED-002", medicineName: "Augmentin 625mg", quantity: 2, unitPrice: 15.00, totalPrice: 30.00 }
      ],
      createdAt: new Date().toISOString()
    }
  ] as Sale[],

  suppliers: [
    {
      id: "SUP-001", name: "MedCorp Distributors", contactPerson: "Ali Khan",
      phone: "+92 300 1234567", email: "contact@medcorp.com", address: "Karachi, PK", status: "Active"
    },
    {
      id: "SUP-002", name: "HealthPharm Supplies", contactPerson: "Sara Ahmed",
      phone: "+92 321 7654321", email: "sales@healthpharm.com", address: "Lahore, PK", status: "Active"
    }
  ] as Supplier[]
};

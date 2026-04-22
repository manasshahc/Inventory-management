import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB833x-zbYmrqBi2lh9kA-uy4ZLtYFDlpM",
  authDomain: "inventory-management-e017f.firebaseapp.com",
  projectId: "inventory-management-e017f",
  storageBucket: "inventory-management-e017f.firebasestorage.app",
  messagingSenderId: "460566293383",
  appId: "1:460566293383:web:ed4660c914d687dc564122"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Data
const pid_laptop = 'p-ele-001';
const pid_phone = 'p-ele-002';
const pid_tablet = 'p-ele-003';
const pid_earbuds = 'p-ele-004';
const pid_monitor = 'p-ele-005';

const pid_hoodie = 'p-fas-001';
const pid_jeans = 'p-fas-002';
const pid_sneakers = 'p-fas-003';
const pid_jacket = 'p-fas-004';
const pid_tshirt = 'p-fas-005';

const sid_electrohub = 's-001';
const sid_nextech = 's-002';
const sid_globalfash = 's-003';
const sid_trendline = 's-004';

const DEFAULT_PRODUCTS = [
  { id: pid_laptop, name: 'Gaming Laptop G15 Pro', sku: 'ELE-LP-001', category: 'Electronics', supplier: 'ElectroHub Distribution', purchasePrice: 72000, sellingPrice: 94999, quantity: 14, minStockThreshold: 3, manufacturingDate: '2024-01-15', expiryDate: '', barcode: '8901001001001', batchNumber: 'BAT-ELE-001', storageLocation: 'SEC-A1', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 30).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: pid_phone, name: 'Smartphone X12 Ultra', sku: 'ELE-PH-002', category: 'Electronics', supplier: 'NexTech Wholesale', purchasePrice: 42000, sellingPrice: 58999, quantity: 28, minStockThreshold: 5, manufacturingDate: '2024-03-10', expiryDate: '', barcode: '8901001002001', batchNumber: 'BAT-ELE-002', storageLocation: 'SEC-A2', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 25).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: pid_tablet, name: 'ProTab 11" AMOLED', sku: 'ELE-TB-003', category: 'Electronics', supplier: 'ElectroHub Distribution', purchasePrice: 28000, sellingPrice: 39999, quantity: 3, minStockThreshold: 4, manufacturingDate: '2024-02-20', expiryDate: '', barcode: '8901001003001', batchNumber: 'BAT-ELE-003', storageLocation: 'SEC-A3', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 20).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: pid_earbuds, name: 'ANC Earbuds Pro 5', sku: 'ELE-EB-004', category: 'Electronics', supplier: 'NexTech Wholesale', purchasePrice: 4500, sellingPrice: 8499, quantity: 55, minStockThreshold: 10, manufacturingDate: '2024-04-05', expiryDate: '', barcode: '8901001004001', batchNumber: 'BAT-ELE-004', storageLocation: 'SEC-A4', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 15).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: pid_monitor, name: '27" 4K Gaming Monitor', sku: 'ELE-MN-005', category: 'Electronics', supplier: 'ElectroHub Distribution', purchasePrice: 18500, sellingPrice: 27999, quantity: 9, minStockThreshold: 2, manufacturingDate: '2024-01-28', expiryDate: '', barcode: '8901001005001', batchNumber: 'BAT-ELE-005', storageLocation: 'SEC-A5', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 18).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 4).toISOString() },
  { id: pid_hoodie, name: 'Premium Cotton Hoodie', sku: 'FAS-HD-001', category: 'Fashion', supplier: 'Global Fashion Sourcing', purchasePrice: 1200, sellingPrice: 2799, quantity: 72, minStockThreshold: 15, manufacturingDate: '2024-04-01', expiryDate: '', barcode: '8902002001001', batchNumber: 'BAT-FAS-001', storageLocation: 'SEC-F1', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 28).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: pid_jeans, name: 'Slim Fit Stretch Denim Jeans', sku: 'FAS-JN-002', category: 'Fashion', supplier: 'TrendLine Apparel', purchasePrice: 900, sellingPrice: 2299, quantity: 88, minStockThreshold: 20, manufacturingDate: '2024-03-15', expiryDate: '', barcode: '8902002002001', batchNumber: 'BAT-FAS-002', storageLocation: 'SEC-F2', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 22).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: pid_sneakers, name: 'Urban Runner Sneakers', sku: 'FAS-SN-003', category: 'Fashion', supplier: 'Global Fashion Sourcing', purchasePrice: 2200, sellingPrice: 4999, quantity: 6, minStockThreshold: 8, manufacturingDate: '2024-02-10', expiryDate: '', barcode: '8902002003001', batchNumber: 'BAT-FAS-003', storageLocation: 'SEC-F3', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 17).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: pid_jacket, name: 'Puffer Winter Jacket', sku: 'FAS-JK-004', category: 'Fashion', supplier: 'TrendLine Apparel', purchasePrice: 3500, sellingPrice: 7499, quantity: 41, minStockThreshold: 10, manufacturingDate: '2024-01-05', expiryDate: '', barcode: '8902002004001', batchNumber: 'BAT-FAS-004', storageLocation: 'SEC-F4', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 35).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: pid_tshirt, name: 'Graphic Tee — Oversized', sku: 'FAS-TS-005', category: 'Fashion', supplier: 'TrendLine Apparel', purchasePrice: 380, sellingPrice: 999, quantity: 130, minStockThreshold: 30, manufacturingDate: '2024-04-12', expiryDate: '', barcode: '8902002005001', batchNumber: 'BAT-FAS-005', storageLocation: 'SEC-F5', imageUrl: '', createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 1).toISOString() },
];

const DEFAULT_SUPPLIERS = [
  { id: sid_electrohub, name: 'ElectroHub Distribution', email: 'sales@electrohub.com', phone: '+91 9001001001', address: 'Tech Plaza, Electronics City, Bengaluru — 560100', contactPerson: 'Arun Kumar', products: ['ELE-LP-001', 'ELE-TB-003', 'ELE-MN-005'], createdAt: new Date(Date.now() - 86400000 * 60).toISOString() },
  { id: sid_nextech, name: 'NexTech Wholesale', email: 'orders@nextech.in', phone: '+91 9002002002', address: 'Nehru Place Market, New Delhi — 110019', contactPerson: 'Priya Mehta', products: ['ELE-PH-002', 'ELE-EB-004'], createdAt: new Date(Date.now() - 86400000 * 55).toISOString() },
  { id: sid_globalfash, name: 'Global Fashion Sourcing', email: 'orders@globalfashion.com', phone: '+91 9003003001', address: 'Fashion Boulevard, Bandra West, Mumbai — 400050', contactPerson: 'Sarah Khan', products: ['FAS-HD-001', 'FAS-SN-003'], createdAt: new Date(Date.now() - 86400000 * 50).toISOString() },
  { id: sid_trendline, name: 'TrendLine Apparel', email: 'supply@trendline.co.in', phone: '+91 9004004001', address: 'Apparel Park, Surat Textile Hub, Surat — 395010', contactPerson: 'Ramesh Patel', products: ['FAS-JN-002', 'FAS-JK-004', 'FAS-TS-005'], createdAt: new Date(Date.now() - 86400000 * 45).toISOString() },
];

const DEFAULT_SALES = [
  { id: 's-001', customerName: 'Rohan Sharma', items: [{ productId: pid_laptop, productName: 'Gaming Laptop G15 Pro', quantity: 1, price: 94999, discount: 5000 }], tax: 18, discount: 5000, totalAmount: 106198, profit: 22999, date: new Date(Date.now() - 86400000 * 1).toISOString(), status: 'completed' },
  { id: 's-002', customerName: 'Ishita Verma', items: [ { productId: pid_hoodie, productName: 'Premium Cotton Hoodie', quantity: 3, price: 2799, discount: 200 }, { productId: pid_tshirt, productName: 'Graphic Tee — Oversized', quantity: 5, price: 999, discount: 100 } ], tax: 12, discount: 300, totalAmount: 13285, profit: 6745, date: new Date(Date.now() - 86400000 * 2).toISOString(), status: 'completed' },
  { id: 's-003', customerName: 'Arjun Singh', items: [{ productId: pid_phone, productName: 'Smartphone X12 Ultra', quantity: 2, price: 58999, discount: 2000 }], tax: 18, discount: 2000, totalAmount: 134877, profit: 31998, date: new Date(Date.now() - 86400000 * 3).toISOString(), status: 'completed' },
  { id: 's-004', customerName: 'Neha Gupta', items: [ { productId: pid_jeans, productName: 'Slim Fit Stretch Denim Jeans', quantity: 4, price: 2299, discount: 300 }, { productId: pid_sneakers, productName: 'Urban Runner Sneakers', quantity: 2, price: 4999, discount: 500 } ], tax: 12, discount: 800, totalAmount: 18685, profit: 8085, date: new Date(Date.now() - 86400000 * 4).toISOString(), status: 'completed' },
];

const DEFAULT_MOVEMENTS = [
  { id: 'sm-001', productId: pid_laptop, productName: 'Gaming Laptop G15 Pro', type: 'stock_in', quantity: 10, note: 'Initial restocking batch', date: new Date(Date.now() - 86400000 * 25).toISOString() },
  { id: 'sm-002', productId: pid_phone, productName: 'Smartphone X12 Ultra', type: 'stock_in', quantity: 30, note: 'New season stock arrival', date: new Date(Date.now() - 86400000 * 22).toISOString() },
  { id: 'sm-003', productId: pid_hoodie, productName: 'Premium Cotton Hoodie', type: 'stock_in', quantity: 80, note: 'Winter collection inbound', date: new Date(Date.now() - 86400000 * 20).toISOString() },
];

const DEFAULT_PURCHASES = [
  { id: 'pur-001', supplierId: sid_electrohub, supplierName: 'ElectroHub Distribution', items: [ { productId: pid_laptop, productName: 'Gaming Laptop G15 Pro', quantity: 10, price: 72000 }, { productId: pid_monitor, productName: '27" 4K Gaming Monitor', quantity: 10, price: 18500 } ], totalAmount: 905000, date: new Date(Date.now() - 86400000 * 25).toISOString(), status: 'received' },
  { id: 'pur-002', supplierId: sid_nextech, supplierName: 'NexTech Wholesale', items: [ { productId: pid_phone, productName: 'Smartphone X12 Ultra', quantity: 30, price: 42000 }, { productId: pid_earbuds, productName: 'ANC Earbuds Pro 5', quantity: 60, price: 4500 } ], totalAmount: 1530000, date: new Date(Date.now() - 86400000 * 22).toISOString(), status: 'received' },
];

const DEFAULT_NOTIFICATIONS = [
  { id: 'notif-001', type: 'low_stock', title: 'Low Stock Alert', message: 'ProTab 11" AMOLED has only 3 units left (threshold: 4)', date: new Date().toISOString(), read: false },
  { id: 'notif-002', type: 'low_stock', title: 'Low Stock Alert', message: 'Urban Runner Sneakers has only 6 units left (threshold: 8)', date: new Date().toISOString(), read: false },
];

async function seed() {
  console.log("Seeding products...");
  for (const item of DEFAULT_PRODUCTS) {
    await setDoc(doc(db, "products", item.id), item);
  }
  console.log("Seeding suppliers...");
  for (const item of DEFAULT_SUPPLIERS) {
    await setDoc(doc(db, "suppliers", item.id), item);
  }
  console.log("Seeding sales...");
  for (const item of DEFAULT_SALES) {
    await setDoc(doc(db, "sales", item.id), item);
  }
  console.log("Seeding movements...");
  for (const item of DEFAULT_MOVEMENTS) {
    await setDoc(doc(db, "stockMovements", item.id), item);
  }
  console.log("Seeding purchases...");
  for (const item of DEFAULT_PURCHASES) {
    await setDoc(doc(db, "purchases", item.id), item);
  }
  console.log("Seeding notifications...");
  for (const item of DEFAULT_NOTIFICATIONS) {
    await setDoc(doc(db, "notifications", item.id), item);
  }
  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch(console.error);

import { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc, 
  query,
  runTransaction
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product, Supplier, Sale, Purchase, StockMovement, Notification } from '../lib/store';
import { v4 as uuidv4 } from 'uuid';

export function useFirestoreCollection<T>(collectionName: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const q = query(collection(db, collectionName));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const results: T[] = [];
        snapshot.forEach((doc) => {
          results.push({ ...doc.data() } as T);
        });
        setData(results);
        setLoading(false);
      },
      (err) => {
        console.error(`Error fetching ${collectionName}:`, err);
        setError(err as Error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionName]);

  return { data, loading, error };
}

// ─── Products ─────────────────────────────────────────────────────────────

export function useProducts() { return useFirestoreCollection<Product>('products'); }

export const addProductToFirestore = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
  const newId = uuidv4();
  const docRef = doc(db, 'products', newId);
  const newProduct = { ...product, id: newId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  await setDoc(docRef, newProduct);
  return newProduct;
};

export const updateProductInFirestore = async (id: string, product: Partial<Product>) => {
  await updateDoc(doc(db, 'products', id), { ...product, updatedAt: new Date().toISOString() });
};

export const deleteProductFromFirestore = async (id: string) => {
  await deleteDoc(doc(db, 'products', id));
};

// ─── Suppliers ────────────────────────────────────────────────────────────

export function useSuppliers() { return useFirestoreCollection<Supplier>('suppliers'); }

export const addSupplierToFirestore = async (supplier: Omit<Supplier, 'id' | 'createdAt'>) => {
  const newId = uuidv4();
  const docRef = doc(db, 'suppliers', newId);
  const newSupplier = { ...supplier, id: newId, createdAt: new Date().toISOString() };
  await setDoc(docRef, newSupplier);
  return newSupplier;
};

export const updateSupplierInFirestore = async (id: string, supplier: Partial<Supplier>) => {
  await updateDoc(doc(db, 'suppliers', id), supplier);
};

export const deleteSupplierFromFirestore = async (id: string) => {
  await deleteDoc(doc(db, 'suppliers', id));
};

// ─── Sales ────────────────────────────────────────────────────────────────

export function useSales() { return useFirestoreCollection<Sale>('sales'); }

export const addSaleToFirestore = async (sale: Omit<Sale, 'id'>) => {
  const newId = uuidv4();
  const saleRef = doc(db, 'sales', newId);
  const newSale = { ...sale, id: newId };
  
  await runTransaction(db, async (transaction) => {
    // Read all products involved first
    const productRefs = sale.items.map(item => ({ item, ref: doc(db, 'products', item.productId) }));
    const productDocs = [];
    for (const { ref } of productRefs) {
      const pDoc = await transaction.get(ref);
      if (!pDoc.exists()) throw new Error("Product does not exist!");
      productDocs.push({ pDoc, ref });
    }
    
    // Perform all writes
    transaction.set(saleRef, newSale);
    
    for (let i = 0; i < productRefs.length; i++) {
      const item = productRefs[i].item;
      const { pDoc, ref } = productDocs[i];
      const data = pDoc.data() as Product;
      const newQty = Math.max(0, data.quantity - item.quantity);
      transaction.update(ref, { quantity: newQty, updatedAt: new Date().toISOString() });
    }
  });

  return newSale;
};

// ─── Purchases ────────────────────────────────────────────────────────────

export function usePurchases() { return useFirestoreCollection<Purchase>('purchases'); }

export const addPurchaseToFirestore = async (purchase: Omit<Purchase, 'id'>) => {
  const newId = uuidv4();
  const purchaseRef = doc(db, 'purchases', newId);
  const newPurchase = { ...purchase, id: newId };
  
  if (purchase.status === 'received') {
    await runTransaction(db, async (transaction) => {
      const productRefs = purchase.items.map(item => ({ item, ref: doc(db, 'products', item.productId) }));
      const productDocs = [];
      for (const { ref } of productRefs) {
        const pDoc = await transaction.get(ref);
        if (!pDoc.exists()) throw new Error("Product does not exist!");
        productDocs.push({ pDoc, ref });
      }
      
      transaction.set(purchaseRef, newPurchase);
      
      for (let i = 0; i < productRefs.length; i++) {
        const item = productRefs[i].item;
        const { pDoc, ref } = productDocs[i];
        const data = pDoc.data() as Product;
        transaction.update(ref, { quantity: data.quantity + item.quantity, updatedAt: new Date().toISOString() });
      }
    });
  } else {
    await setDoc(purchaseRef, newPurchase);
  }
  
  return newPurchase;
};

// ─── Stock Movements ──────────────────────────────────────────────────────

export function useStockMovements() { return useFirestoreCollection<StockMovement>('stockMovements'); }

export const addStockMovementToFirestore = async (movement: Omit<StockMovement, 'id'>) => {
  const newId = uuidv4();
  const movementRef = doc(db, 'stockMovements', newId);
  const newMovement = { ...movement, id: newId };
  
  await runTransaction(db, async (transaction) => {
    const productRef = doc(db, 'products', movement.productId);
    const pDoc = await transaction.get(productRef);
    if (!pDoc.exists()) throw new Error("Product does not exist!");
    
    transaction.set(movementRef, newMovement);
    
    const data = pDoc.data() as Product;
    let newQty = data.quantity;
    if (movement.type === 'stock_in' || movement.type === 'return') newQty += movement.quantity;
    else newQty = Math.max(0, newQty - movement.quantity);
    
    transaction.update(productRef, { quantity: newQty, updatedAt: new Date().toISOString() });
  });

  return newMovement;
};

// ─── Notifications ────────────────────────────────────────────────────────

export function useNotifications() { return useFirestoreCollection<Notification>('notifications'); }

export const addNotificationToFirestore = async (notification: Omit<Notification, 'id'>) => {
  const newId = uuidv4();
  const docRef = doc(db, 'notifications', newId);
  const newNotif = { ...notification, id: newId };
  await setDoc(docRef, newNotif);
};

export const updateNotificationInFirestore = async (id: string, data: Partial<Notification>) => {
  await updateDoc(doc(db, 'notifications', id), data);
};

export const deleteNotificationFromFirestore = async (id: string) => {
  await deleteDoc(doc(db, 'notifications', id));
};

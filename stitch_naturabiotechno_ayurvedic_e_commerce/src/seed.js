import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-config.js';

const products = [
    // ... existing products ...
];

export async function seedProducts() {
    let app;
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApp();
    }
    
    const db = getFirestore(app);
    const colRef = collection(db, 'products');

    
    console.log("Starting seeding...");
    
    for (const product of products) {
        try {
            await addDoc(colRef, product);
            console.log(`Added ${product.name}`);
        } catch (e) {
            console.error(`Error adding ${product.name}: `, e);
        }
    }
    
    console.log("Seeding complete!");
}

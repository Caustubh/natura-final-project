import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, collection, addDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-config.js';
import { Router } from './router.js';
import { HomeView } from './views/HomeView.js';
import { CatalogView } from './views/CatalogView.js';
import { CartView } from './views/CartView.js';
import { AuthView } from './views/AuthView.js';
import { AboutView } from './views/AboutView.js';
import { renderNavbar, renderFooter } from './components/Layout.js';


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// App State
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// Routes
const routes = [
    { path: '#/', view: HomeView },
    { path: '#/catalog', view: CatalogView },
    { path: '#/cart', view: CartView },
    { path: '#/auth', view: AuthView },
    { path: '#/about', view: AboutView }
];


const router = new Router(routes);

// Initial Layout Render
function updateLayout() {
    document.getElementById('navbar').innerHTML = renderNavbar(currentUser, cart.reduce((acc, i) => acc + i.quantity, 0));
    document.getElementById('footer').innerHTML = renderFooter();
}

// Auth State Listener
onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (user) {
        // Fetch cart from Firestore if logged in
        try {
            const cartDoc = await getDoc(doc(db, 'carts', user.uid));
            if (cartDoc.exists()) {
                const cloudCart = cartDoc.data().items || [];
                // Simple merge or priority logic
                if (cloudCart.length > 0) cart = cloudCart;
            }
        } catch (e) {
            console.error("Cart fetch error:", e);
        }
    }
    updateLayout();
    // Re-render current view if it's the cart or auth
    if (window.location.hash === '#/cart' || window.location.hash === '#/auth') {
        router.handleRouteChange();
    }
});

// Event Handlers
window.addEventListener('add-to-cart', (e) => {
    const newItem = e.detail;
    const existing = cart.find(i => i.id === newItem.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push(newItem);
    }
    saveCart();
    updateLayout();
    alert(`${newItem.name} added to your ritual.`);
});

window.addEventListener('update-cart-qty', (e) => {
    const { id, delta } = e.detail;
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
        updateLayout();
        router.handleRouteChange();
    }
});

window.addEventListener('remove-from-cart', (e) => {
    cart = cart.filter(i => i.id !== e.detail.id);
    saveCart();
    updateLayout();
    router.handleRouteChange();
});

window.addEventListener('auth-action', async (e) => {
    const { type, email, password } = e.detail;
    try {
        if (type === 'login') {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.hash = '#/';
        } else if (type === 'signup') {
            await createUserWithEmailAndPassword(auth, email, password);
            window.location.hash = '#/';
        } else if (type === 'google') {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
            window.location.hash = '#/';
        } else if (type === 'logout') {
            await signOut(auth);
            window.location.hash = '#/';
        }
    } catch (error) {
        console.error("Auth error:", error);
        alert(error.message);
    }
});

window.addEventListener('checkout', async (e) => {
    if (!currentUser) {
        alert("Please login to proceed with your integration check.");
        window.location.hash = '#/auth';
        return;
    }

    const address = e.detail;
    try {
        await addDoc(collection(db, 'orders'), {
            userId: currentUser.uid,
            items: cart,
            address: address,
            timestamp: new Date(),
            status: 'processing'
        });
        
        alert("Your ritual integration has begun. Our alchemists are preparing your selection.");
        cart = [];
        saveCart();
        window.location.hash = '#/';
    } catch (error) {
        console.error("Checkout error:", error);
        alert("Failed to initiate integration. Please check your connectivity.");
    }
});

async function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    if (currentUser) {
        try {
            await setDoc(doc(db, 'carts', currentUser.uid), { items: cart });
        } catch (e) {
            console.error("Cloud cart save error:", e);
        }
    }
}

// Initial Render
updateLayout();

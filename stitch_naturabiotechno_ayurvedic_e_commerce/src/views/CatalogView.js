import { View } from './View.js';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

export class CatalogView extends View {
    constructor() {
        super();
        this.title = "Catalog | Naturabiotechno";
        this.db = getFirestore();
    }

    async render() {
        let products = [];
        try {
            const querySnapshot = await getDocs(collection(this.db, "products"));
            querySnapshot.forEach((doc) => {
                products.push({ id: doc.id, ...doc.data() });
            });
        } catch (e) {
            console.error("Error fetching products:", e);
            // Fallback products if Firestore is empty or fails
            products = this.getFallbackProducts();
        }

        if (products.length === 0) {
            products = this.getFallbackProducts();
        }

        return `
        <main class="pt-28 pb-20">
            <section class="px-8 mb-16 max-w-7xl mx-auto">
                <div class="relative overflow-hidden rounded-xl bg-primary-container p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
                    <div class="relative z-10 w-full md:w-1/2">
                        <span class="text-on-primary-container font-label text-sm tracking-[0.2em] mb-4 block">PREMIUM APOTHECARY</span>
                        <h1 class="text-4xl md:text-6xl text-white font-headline font-bold leading-tight mb-6 -tracking-wider">Nature's Wisdom, <br/>Refined.</h1>
                        <p class="text-on-primary-container/80 text-lg max-w-md leading-relaxed">Biotechnologically enhanced Ayurvedic extracts.</p>
                    </div>
                </div>
            </section>

            <section class="px-8 max-w-7xl mx-auto">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${products.map(p => this.renderProductCard(p)).join('')}
                </div>
            </section>
        </main>
        `;
    }

    renderProductCard(p) {
        return `
        <div class="group bg-surface-container-low rounded-xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
            <div class="aspect-[4/5] overflow-hidden relative">
                <img alt="${p.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="${p.imageUrl}"/>
                ${p.bestseller ? `<div class="absolute top-4 left-4"><span class="bg-primary text-on-primary text-[10px] px-3 py-1 rounded-full tracking-widest font-bold">BESTSELLER</span></div>` : ''}
            </div>
            <div class="p-8">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-2xl font-headline font-bold text-on-surface">${p.name}</h3>
                    <span class="text-xl font-body font-bold text-primary">$${p.price.toFixed(2)}</span>
                </div>
                <p class="text-on-surface-variant text-sm leading-relaxed mb-6">${p.description}</p>
                <button class="add-to-cart w-full bg-primary text-on-primary py-4 rounded-full font-bold tracking-wide hover:bg-primary-container transition-colors flex items-center justify-center gap-2" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-image="${p.imageUrl}">
                    Add to Cart
                    <span class="material-symbols-outlined text-lg">add_shopping_cart</span>
                </button>
            </div>
        </div>
        `;
    }

    getFallbackProducts() {
        return [
            { id: 'p1', name: 'Ashwagandha', price: 42.00, description: 'Standardized to 10% Withanolides for stress resilience.', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh8_9iwGETOpWPm5ei9Gk5DIXNWwkp-BACsadAhUjMwv9dufOLB72j2UzwF9zC9fi0QzLIQK2xad7iDh78w25VbWrqWmlr7IQwQd3fw2x1uxmyCPye0nsN6pJ2bL35XyKryWWgu9PPzxyOYBmtlQ3pRJPJ3lwkZibCNBnTlgoFPo_tBtUXgwXE7pBbLXRrzvJoEmiiB2aQ7XXJlm9PBQeb1LW5Qk7b4sXRmFGCGdGuYUdbEJ3Iln7L7YS0zRl8KlTJffiT5G-QWHyV', bestseller: true },
            { id: 'p2', name: 'Shilajit', price: 68.00, description: 'Purified Himalayan resin with over 84 minerals.', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx-C4hsfdvEi-kKoB5dWP27RrzS-6gutAKZ6Zq7H_SeUebiNSJydAwK4lNgVvHO1R9EsrA2jiJHsUNfvGOguVrbVa3LpZH_8Kb8G0WexbnuqHyd3UZ9cqOpmfoQoVs4pDsRMQXW9dM4UuttLyCP3SAIl0jZap77hm27aUHD-kM3Nknt2rDzqrsnnd5lBxz3s2uc_KGXOUe0KTdtfDjrDFJfoQyAW7lqgz1vZrQGq52rVAxTrJsXcVrh6Uf7HtcmbGglExzNAVfnbyO' },
            { id: 'p3', name: 'Safed Musli', price: 35.00, description: 'A powerful revitalizer for physical strength.', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADLdXcWMDtluxbwHYY0erVyhsINSqaSWKrsnNmSAORxPiDctqxeD7pl4a8L1zvyT5H3UJFvR5qfp4-rC_kTx7EMkVsaX7Q7z-3-e1mpJfjqSd1i6FSYkQmg5G4d7THomVGFCu8qNUWif31HpqB9dUKThV-6cfizgtQbqiS3h0XvJfFOFOfAkwF3Vz3OsAcvpdXdU2z0A39z8wo8bAgnlUMJ6Phw81IGR2NtIYPDfLi-Of-1js-Cxm7mqbgU0l0U2DKg8q7jOdV-Rrw' }
        ];
    }

    async afterRender() {
        const buttons = document.querySelectorAll('.add-to-cart');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = {
                    id: btn.dataset.id,
                    name: btn.dataset.name,
                    price: parseFloat(btn.dataset.price),
                    image: btn.dataset.image,
                    quantity: 1
                };
                window.dispatchEvent(new CustomEvent('add-to-cart', { detail: item }));
            });
        });
    }
}

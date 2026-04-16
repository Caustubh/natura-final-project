import { View } from './View.js';

export class CartView extends View {
    constructor() {
        super();
        this.title = "Cart | Naturabiotechno";
    }

    async render() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const processingFee = cart.length > 0 ? 12.50 : 0;
        const total = subtotal + processingFee;

        if (cart.length === 0) {
            return `
            <main class="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
                <h1 class="text-4xl font-headline font-bold text-primary mb-8">Your Ritual is Empty</h1>
                <p class="text-on-surface-variant mb-12">Begin your journey by selecting elements from our catalog.</p>
                <a href="#/catalog" class="bg-primary text-on-primary px-10 py-4 rounded-full font-bold inline-block hover:shadow-lg transition-all">Explore Catalog</a>
            </main>
            `;
        }

        return `
        <main class="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <header class="mb-12 md:mb-20">
                <h1 class="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tighter mb-4">Your Ritual Selection</h1>
                <p class="text-on-surface-variant font-body max-w-xl leading-relaxed">Prepare for your next step in cellular wellness.</p>
            </header>
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div class="lg:col-span-8 space-y-8">
                    ${cart.map(item => this.renderCartItem(item)).join('')}
                    
                    <!-- Address Input Section -->
                    <div class="bg-surface-container-low rounded-xl p-8 mt-12">
                        <h3 class="text-2xl font-headline text-primary mb-6">Integration Details (Shipping Address)</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="md:col-span-2">
                                <label class="block text-sm font-bold text-on-surface-variant mb-2">Full Name</label>
                                <input type="text" id="full-name" class="w-full bg-surface border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/20" placeholder="Your name as etched in history">
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-sm font-bold text-on-surface-variant mb-2">Street Address</label>
                                <input type="text" id="address" class="w-full bg-surface border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/20" placeholder="House no, Street name">
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-on-surface-variant mb-2">City</label>
                                <input type="text" id="city" class="w-full bg-surface border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/20" placeholder="City">
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-on-surface-variant mb-2">Postal Code</label>
                                <input type="text" id="zip" class="w-full bg-surface border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/20" placeholder="Zip/Postal">
                            </div>
                        </div>
                    </div>
                </div>

                <aside class="lg:col-span-4 sticky top-32">
                    <div class="bg-surface-container p-8 rounded-xl shadow-sm border border-outline-variant/10">
                        <h2 class="text-2xl font-headline text-primary mb-8 tracking-tight">Summary of Balance</h2>
                        <div class="space-y-4 mb-8">
                            <div class="flex justify-between items-center text-on-surface-variant">
                                <span class="text-sm">Subtotal</span>
                                <span class="text-lg">$${subtotal.toFixed(2)}</span>
                            </div>
                            <div class="flex justify-between items-center text-on-surface-variant">
                                <span class="text-sm">Eco-Conscious Shipping</span>
                                <span class="text-lg text-secondary">Free</span>
                            </div>
                            <div class="flex justify-between items-center text-on-surface-variant">
                                <span class="text-sm">Laboratory Processing</span>
                                <span class="text-lg">$${processingFee.toFixed(2)}</span>
                            </div>
                            <div class="pt-4 border-t border-outline-variant/20 flex justify-between items-center text-primary">
                                <span class="font-headline font-bold text-lg">Total Investment</span>
                                <span class="font-headline font-bold text-2xl">$${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button id="checkout-btn" class="w-full bg-primary text-on-primary py-5 rounded-full font-bold hover:bg-primary-container transition-all duration-500 shadow-md">
                            Begin Integration Check
                        </button>
                    </div>
                </aside>
            </div>
        </main>
        `;
    }

    renderCartItem(item) {
        return `
        <div class="group bg-surface-container-low rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-8 transition-all duration-500 hover:bg-surface-container">
            <div class="w-full md:w-32 h-32 rounded-xl overflow-hidden shrink-0">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="flex-grow flex flex-col justify-between py-2">
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="text-xl font-headline text-primary mb-1">${item.name}</h3>
                        <p class="text-[10px] font-label text-on-surface-variant uppercase tracking-widest">Molecular Extract</p>
                    </div>
                    <span class="text-lg font-headline text-tertiary">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="mt-4 flex items-center justify-between">
                    <div class="flex items-center gap-4 bg-surface rounded-full px-4 py-2 border border-outline-variant/20">
                        <button class="qty-minus hover:text-primary transition-colors" data-id="${item.id}"><span class="material-symbols-outlined text-sm">remove</span></button>
                        <span class="font-bold text-primary w-4 text-center">${item.quantity}</span>
                        <button class="qty-plus hover:text-primary transition-colors" data-id="${item.id}"><span class="material-symbols-outlined text-sm">add</span></button>
                    </div>
                    <button class="delete-item text-on-surface-variant hover:text-error transition-colors flex items-center gap-2 text-sm" data-id="${item.id}">
                        <span class="material-symbols-outlined text-lg">delete_outline</span>
                        Remove
                    </button>
                </div>
            </div>
        </div>
        `;
    }

    async afterRender() {
        // Event listeners for quantity changes and removal
        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('update-cart-qty', { detail: { id: btn.dataset.id, delta: 1 } }));
            });
        });

        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('update-cart-qty', { detail: { id: btn.dataset.id, delta: -1 } }));
            });
        });

        document.querySelectorAll('.delete-item').forEach(btn => {
            btn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('remove-from-cart', { detail: { id: btn.dataset.id } }));
            });
        });

        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                const addressData = {
                    name: document.getElementById('full-name').value,
                    street: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    zip: document.getElementById('zip').value
                };
                
                if (!addressData.name || !addressData.street) {
                    alert("Please provide the integration details (shipping address) for your ritual.");
                    return;
                }

                window.dispatchEvent(new CustomEvent('checkout', { detail: addressData }));
            });
        }
    }
}

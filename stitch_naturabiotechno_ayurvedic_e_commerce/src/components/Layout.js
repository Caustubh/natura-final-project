export function renderNavbar(user = null, cartCount = 0) {
    return `
    <div class="flex justify-between items-center px-8 py-4 max-w-full">
        <div class="text-2xl font-bold text-[#154212] dark:text-[#a3b18a] font-['Noto_Serif'] tracking-tight">
            <a href="#/">Naturabiotechno</a>
        </div>
        <div class="hidden md:flex items-center gap-8">
            <a class="text-[#154212] dark:text-[#a3b18a] hover:border-b-2 hover:border-[#154212] transition-all font-['Noto_Serif'] tracking-tight" href="#/">Home</a>
            <a class="text-stone-600 dark:text-stone-400 hover:text-[#2d5a27] transition-colors duration-300 font-['Noto_Serif'] tracking-tight" href="#/catalog">Catalog</a>
            <a class="text-stone-600 dark:text-stone-400 hover:text-[#2d5a27] transition-colors duration-300 font-['Noto_Serif'] tracking-tight" href="#/about">About Us</a>
        </div>
        <div class="flex items-center gap-6">
            <a href="#/cart" class="relative group">
                <span class="material-symbols-outlined text-[#154212] dark:text-[#a3b18a]">shopping_cart</span>
                ${cartCount > 0 ? `<span class="absolute -top-2 -right-2 bg-tertiary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">${cartCount}</span>` : ''}
            </a>
            <a href="#/auth" class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[#154212] dark:text-[#a3b18a]">account_circle</span>
                ${user ? `<span class="text-xs font-bold text-primary hidden lg:block">${user.email.split('@')[0]}</span>` : ''}
            </a>
        </div>
    </div>
    `;
}

export function renderFooter() {
    return `
    <div class="flex flex-col items-center gap-6 px-10">
        <div class="text-lg font-serif italic text-[#154212] dark:text-[#a3b18a]">Naturabiotechno</div>
        <div class="flex flex-wrap justify-center gap-8 md:gap-12 text-sm">
            <a class="text-stone-500 hover:text-[#642503] transition-colors duration-300" href="#">Sustainability</a>
            <a class="text-stone-500 hover:text-[#642503] transition-colors duration-300" href="#">Lab Results</a>
            <a class="text-stone-500 hover:text-[#642503] transition-colors duration-300" href="#">Privacy Policy</a>
        </div>
        <div class="text-stone-500 text-sm text-center">
            © 2024 Naturabiotechno. Ancient Wisdom, Modern Science.
        </div>
        <div class="flex gap-4 mt-4">
            <span class="material-symbols-outlined text-stone-400">eco</span>
            <span class="material-symbols-outlined text-stone-400">science</span>
            <span class="material-symbols-outlined text-stone-400">self_improvement</span>
        </div>
    </div>
    `;
}

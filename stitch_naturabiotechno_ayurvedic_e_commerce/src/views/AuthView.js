import { View } from './View.js';

export class AuthView extends View {
    constructor() {
        super();
        this.title = "Login | Naturabiotechno";
        this.isLogin = true;
    }

    async render() {
        return `
        <main class="min-h-screen flex items-center justify-center relative overflow-hidden p-6">
            <!-- Peaceful Background Element -->
            <div class="absolute inset-0 z-0">
                <img alt="foggy forest" class="w-full h-full object-cover opacity-30 grayscale-[20%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-z0n5kGjqLAmllGhBNFnySIwN9rnMf2-8j1qCVW3L8q_tf9iKsyf3hpP_mE2FqbH7DvyINHmN0rFqE6jd44kMni4zSugitXJ8gQ6u-tX-BB4uN4Te39JKtIQ7k16l2f0KW0ulz6JYCcxLPicWfrOipgjyDHW3nz-pEP-Nd-SAhC60lf1hbjEmSjXvNE0BGXrrW-S_XmoYun9Tnm6Q6gq50gBe21wq__YHCdo6ucgkmFgeHWkXDX4-rYSBQpaS2sNJEFcjpOboxL62"/>
                <div class="absolute inset-0 bg-gradient-to-tr from-surface via-surface/80 to-transparent"></div>
            </div>

            <!-- Auth Container -->
            <div class="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-xl shadow-2xl bg-surface-container-lowest">
                <!-- Left Side: Branding -->
                <div class="hidden md:flex flex-col justify-between p-12 bg-primary text-on-primary">
                    <div class="space-y-4">
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-3xl">eco</span>
                            <span class="font-headline text-2xl font-bold tracking-tight italic">Naturabiotechno</span>
                        </div>
                        <div class="pt-8">
                            <h2 class="text-4xl lg:text-5xl font-bold leading-tight -tracking-[0.02em]">Where Ancient Wisdom <br/>Meets Science.</h2>
                        </div>
                    </div>
                </div>

                <!-- Right Side: Form Content -->
                <div class="p-8 md:p-16 flex flex-col justify-center bg-surface-container-lowest">
                    <div class="mb-10 text-center md:text-left">
                        <h1 class="text-3xl font-headline font-bold text-primary mb-2">${this.isLogin ? 'Welcome Back' : 'Join the Sanctuary'}</h1>
                        <p class="text-on-surface-variant font-body">${this.isLogin ? 'Sign in to your sanctuary account.' : 'Create an account to begin your ritual.'}</p>
                    </div>

                    <form id="auth-form" class="space-y-6">
                        <div class="space-y-1">
                            <label class="text-sm font-semibold text-on-surface ml-1 font-label">Email Address</label>
                            <div class="relative">
                                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                                <input id="email" class="w-full pl-12 pr-4 py-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-secondary/30 transition-all placeholder:text-outline" placeholder="name@nature.com" type="email" required/>
                            </div>
                        </div>
                        <div class="space-y-1">
                            <label class="text-sm font-semibold text-on-surface ml-1 font-label">Password</label>
                            <div class="relative">
                                <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                                <input id="password" class="w-full pl-12 pr-4 py-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-secondary/30 transition-all placeholder:text-outline" placeholder="••••••••" type="password" required/>
                            </div>
                        </div>
                        
                        <button type="submit" class="w-full py-4 bg-primary text-on-primary rounded-full font-bold text-lg hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                            ${this.isLogin ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>

                    <div class="mt-8 flex flex-col gap-4">
                        <div class="relative flex items-center justify-center">
                            <div class="flex-grow border-t border-outline-variant/30"></div>
                            <span class="px-4 text-[10px] font-label uppercase tracking-widest text-outline">Or continue with</span>
                            <div class="flex-grow border-t border-outline-variant/30"></div>
                        </div>
                        <button id="google-auth" class="flex-1 py-3 px-4 rounded-xl border border-outline-variant/40 flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors">
                             <img alt="Google" class="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb6iH7o8D0cHcnI2BtPbxHGBOtHXLZmUTBdoiAoVpdNgIrUwZRxu8UrPer09RqTXki6SHZh7ITwK0FDM3jQ0g1tUm6Jb_Qvmzc5Mt00RfP8Eu8uhUsoMMuXpaMWnxedhbUimG4LkS1ecpA_fQmnitw8b5izX7pSV05cyhV0KkelZFDYsPPnlpPeYXY6dZbDuHxq06ODqH0xVyH45iu74LBa2vTb67pYTng7z-L0BPrneJKufWQVNuMfms1iJNRKej3ZNjMX4KlmlGT"/>
                             <span class="text-sm font-semibold">Google</span>
                        </button>
                    </div>

                    <div class="mt-12 text-center">
                        <p class="text-on-surface-variant text-sm font-body">
                            ${this.isLogin ? 'New to Naturabiotechno?' : 'Already have an account?'}
                            <button id="toggle-auth" class="text-primary font-bold ml-1 hover:underline">${this.isLogin ? 'Create an account' : 'Sign In'}</button>
                        </p>
                    </div>
                </div>
            </div>
        </main>
        `;
    }

    async afterRender() {
        const toggleBtn = document.getElementById('toggle-auth');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                this.isLogin = !this.isLogin;
                // Re-render essentially by updating hash or manually updating DOM
                // For SPA, we'll manually update for better UX here
                const form = document.getElementById('view-container');
                this.render().then(html => {
                    form.innerHTML = html;
                    this.afterRender();
                });
            });
        }

        const authForm = document.getElementById('auth-form');
        if (authForm) {
            authForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                window.dispatchEvent(new CustomEvent('auth-action', { 
                    detail: { type: this.isLogin ? 'login' : 'signup', email, password } 
                }));
            });
        }

        const googleBtn = document.getElementById('google-auth');
        if (googleBtn) {
            googleBtn.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('auth-action', { detail: { type: 'google' } }));
            });
        }
    }
}

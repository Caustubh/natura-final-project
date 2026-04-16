import { View } from './View.js';

export class HomeView extends View {
    constructor() {
        super();
        this.title = "Naturabiotechno | Home";
    }

    async render() {
        return `
        <main class="pt-20">
            <!-- Hero Section: The Living Laboratory -->
            <section class="relative min-h-[921px] flex items-center px-8 md:px-20 overflow-hidden">
                <div class="absolute inset-0 z-0">
                    <img alt="Serene backgrounds" class="w-full h-full object-cover opacity-30 grayscale-[0.2]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8qPBFrsuDo3Ya2MwPayK2y2Cnd6GKmTOqeKfHbG6mVlGteYjZXjHgoUqIWJtHXt21DuV1MzafC_Li6rw9_KulNHyVKpPwcY8BdKS-Pyv5U-vWO8PNBfBFz4_Tmc4gwDHcK_DVslBdzp-MvGqwYs71bkyoEVg0cbMgXH_LFdEu7ujKPF_rhrmEDCNoZy0ACXbBxY2Q1C-05rCV9WY3_POT0GML6Em2bYn58mPq55eABGacf89SuwU_YyrtuYU76mehUybFnTu3uDuH"/>
                    <div class="absolute inset-0 bg-gradient-to-tr from-surface via-transparent to-primary-container/10"></div>
                </div>
                <div class="relative z-10 max-w-4xl asymmetric-grid gap-12 items-center">
                    <div class="space-y-8">
                        <span class="inline-block px-4 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-bold tracking-widest uppercase">Ancient Wisdom Meets Biotech</span>
                        <h1 class="text-6xl md:text-8xl font-serif text-primary leading-[1.1] tracking-tighter">
                            Revitalize Your <span class="italic text-tertiary">Prana</span>
                        </h1>
                        <p class="text-lg text-on-surface-variant font-body max-w-lg leading-relaxed">
                            Harnessing the molecular precision of modern science to unlock the potent healing properties of traditional Ayurvedic herbs. Pure, standardized, and laboratory-verified.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <a href="#/catalog" class="bg-primary text-on-primary px-10 py-4 rounded-full font-bold hover:bg-primary-container transition-all duration-300 shadow-lg shadow-primary/20 inline-block text-center">Explore Extracts</a>
                            <button class="bg-secondary-container/40 text-on-secondary-container px-10 py-4 rounded-full font-bold glass-effect hover:bg-secondary-container/60 transition-all duration-300">Our Science</button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Product Spotlight -->
            <section class="py-24 px-8 md:px-20 bg-surface-container-low">
                <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div class="max-w-2xl">
                        <h2 class="text-4xl font-serif text-primary mb-4">Featured Bio-Extracts</h2>
                        <p class="text-on-surface-variant">Our signature formulations are triple-tested for bioavailability and spiritual purity.</p>
                    </div>
                    <a href="#/catalog" class="text-tertiary font-bold flex items-center gap-2 hover:gap-4 transition-all underline underline-offset-8">
                        View Entire Catalog <span class="material-symbols-outlined">trending_flat</span>
                    </a>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div class="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container h-[500px]">
                         <img alt="Ashwagandha" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0MJIERSZWbj_flIpjdvBMaICrsYjOVDqv5qNgsjroZ7JhMMnHrBKbtea8INpydkMp55puSysyHyZm9b9mh4e4xbXYRH5HszTGpQbW_-jowy19PRy9CrV_Ky62j9z_ybiF_3HllWUwQ6ls-HPJPmVo888ViJOpCbPclV5xUj06kSAo4Ld1eZGPpNZrXiKhs73Duak9sh6uz9X1mkkvkJm5b22FsFNLf99YKh3OGMtq-rFpXcl726wyQW91Bf13An8xUK5Qa6EcHLdG"/>
                         <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                         <div class="absolute bottom-0 p-10 space-y-4">
                            <h3 class="text-4xl font-serif text-white">Ashwagandha Gold</h3>
                            <p class="text-white/80 max-w-md">KSM-66 high-potency extract for stress resilience.</p>
                            <a href="#/catalog" class="bg-white text-primary px-6 py-2 rounded-full text-sm font-bold inline-block">Shop Formula</a>
                         </div>
                    </div>
                    <div class="md:col-span-4 group relative overflow-hidden rounded-xl bg-tertiary-container h-[500px]">
                         <img alt="Shilajit" class="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAnUp4DITtV4CQyz6whhpcbL9DENW846weIY68uDJHbQ6MgjeudfNw75oJgILniFXGrQ5p5WK7raA9eUj__PZG21dP8gLRjxKy7Zy8mPcyCNnyZw8JKpg12rniq9LLNJcRZ3ivBtNEqe2ijJjbUVCmFJiN60CIL-QQnQTfhOY8xbpmPVf3gEVzI3BChP9OxV8o1CJsPagCYwizIrA96iyqbiM_QAhWIQOttx8oeIH4mnQLNxkX_XscdWAHRjiJPn0os188DLEqPCmV"/>
                         <div class="absolute inset-0 flex flex-col justify-end p-8">
                            <span class="text-tertiary-fixed text-xs font-bold tracking-widest mb-2">MINERAL RICH</span>
                            <h3 class="text-3xl font-serif text-white mb-4">Himalayan Shilajit</h3>
                            <button class="border border-white/40 text-white hover:bg-white hover:text-tertiary transition-colors px-6 py-2 rounded-full text-sm font-bold">Discover More</button>
                         </div>
                    </div>
                </div>
            </section>

            <!-- Philosophy Section -->
            <section class="py-24 px-8 md:px-20 overflow-hidden">
                <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20">
                    <div class="w-full md:w-1/2 relative">
                        <div class="relative z-10 w-4/5 aspect-square rounded-2xl overflow-hidden shadow-2xl">
                             <img alt="Mindfulness" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_wDDcSqA9hyMjS82y3rPqpC_q1NPhL7_g08MO7MHRZ-dcT9A07Au3RT_c8nuTIcqjFkCDUMBTi-Fq9oEA0bGKG9qqLj_uon6RWd_muBn-zh2HSGrnS60bI_pb_wSmJv0M_yJVedsNk_pxI5ny2_jzYrHzlfvwQnCDwbCZVzv9p3ME1YC9-Xo_ikLn--g-SACe4ZjH-NX0ps_gYCp3yZGFU-poIqmTd1SJo5JZeGYhPuvvtCRdxfUXE1oPDFPSfNiq7uYcyjUftT2Q"/>
                        </div>
                    </div>
                    <div class="w-full md:w-1/2 space-y-8">
                        <h2 class="text-5xl font-serif text-primary leading-tight">Beyond Wellness: <br/><span class="text-tertiary italic">Molecular Spirituality</span></h2>
                        <p class="text-on-surface-variant text-lg leading-relaxed">
                            We believe that the molecules found in nature are the physical manifestation of divine intent.
                        </p>
                    </div>
                </div>
            </section>
        </main>
        `;
    }
}

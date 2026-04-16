import { View } from './View.js';

export class AboutView extends View {
    constructor() {
        super();
        this.title = "About Us | Naturabiotechno";
    }

    async render() {
        return `
        <main class="pt-32 pb-20 px-8 max-w-5xl mx-auto">
            <h1 class="text-5xl font-headline text-primary mb-12">The Sanctuary Story</h1>
            <div class="space-y-8 text-lg text-on-surface-variant leading-relaxed">
                <p>Naturabiotechno was born in the intersection of Himalayan tradition and molecular science. Our mission is to preserve the "Prana" (life force) of Ayurvedic wisdom using 21st-century biotechnological precision.</p>
                <p>Every extract in our collection is triple-tested for bioavailability, ensuring that ancient recipes deliver modern performance without compromise.</p>
            </div>
        </main>
        `;
    }
}

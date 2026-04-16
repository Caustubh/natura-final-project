export class Router {
    constructor(routes) {
        this.routes = routes;
        this.currentRoute = null;
        window.addEventListener('hashchange', () => this.handleRouteChange());
        window.addEventListener('load', () => this.handleRouteChange());
    }

    handleRouteChange() {
        const hash = window.location.hash || '#/';
        const route = this.routes.find(r => r.path === hash);
        
        if (route) {
            this.currentRoute = route;
            this.render(route);
        } else {
            // Fallback to home
            window.location.hash = '#/';
        }
    }

    render(route) {
        const container = document.getElementById('view-container');
        if (!container) return;

        // Add fade-out effect
        container.classList.add('fade-out');

        setTimeout(async () => {
            // Clear container
            container.innerHTML = '<div class="flex items-center justify-center h-screen"><div class="loader"></div></div>';
            
            try {
                // Initialize and render the new view
                const viewInstance = new route.view();
                const content = await viewInstance.render();
                
                container.innerHTML = content;
                if (viewInstance.afterRender) {
                    await viewInstance.afterRender();
                }
                
                // Remove fade-out effect
                container.classList.remove('fade-out');
                window.scrollTo(0, 0);
            } catch (error) {
                console.error("Failed to render view:", error);
                container.innerHTML = `<div class="p-20 text-center">
                    <h2 class="text-2xl text-error font-headline">Navigation Error</h2>
                    <p class="text-on-surface-variant mt-4">Failed to load the requested sanctuary path.</p>
                    <a href="#/" class="mt-8 inline-block text-primary font-bold underline">Return Home</a>
                </div>`;
                container.classList.remove('fade-out');
            }
        }, 300);
    }
}

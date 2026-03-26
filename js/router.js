import { store } from './store.js';

export const router = {
  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    // Give external scripts time to attach routeChange listeners
    setTimeout(() => this.handleRoute(), 0);
  },
  
  navigate(path) {
    window.location.hash = path;
  },
  
  handleRoute() {
    let path = window.location.hash.slice(1) || '/';
    
    let param = null;
    let baseRoute = path;
    
    if (path.startsWith('/results/')) {
        param = path.split('/')[2];
        baseRoute = '/results/:id';
    } else if (path.startsWith('/report/')) {
        param = path.split('/')[2];
        baseRoute = '/report/:id';
    }

    const protectedRoutes = ['/dashboard', '/detect', '/results/:id', '/history', '/report/:id', '/threats', '/settings'];
    if (protectedRoutes.includes(baseRoute) && !store.state.user) {
        this.navigate('/login');
        return;
    }
    
    if (path === '/login' && store.state.user) {
        this.navigate('/dashboard');
        return;
    }

    try {
        const event = new CustomEvent('routeChange', { detail: { path: baseRoute, param } });
        document.dispatchEvent(event);
    } catch (e) {
        console.error("Routing error:", e);
    }
  }
};

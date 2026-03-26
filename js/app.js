import { store } from './store.js';
import { router } from './router.js';

import { renderLayout } from './components/Layout.js';
import { renderLandingPage } from './pages/LandingPage.js';
import { renderLoginPage } from './pages/LoginPage.js';
import { renderDashboardPage } from './pages/DashboardPage.js';
import { renderDetectionPage } from './pages/DetectionPage.js';
import { renderResultPage } from './pages/ResultPage.js';
import { renderHistoryPage } from './pages/HistoryPage.js';
import { renderThreatAwarenessPage } from './pages/ThreatAwarenessPage.js';
import { renderSettingsPage } from './pages/SettingsPage.js';
import { renderReportPage } from './pages/ReportPage.js';

const routes = {
    '/': renderLandingPage,
    '/login': renderLoginPage,
    '/dashboard': renderDashboardPage,
    '/detect': renderDetectionPage,
    '/results/:id': renderResultPage,
    '/history': renderHistoryPage,
    '/threats': renderThreatAwarenessPage,
    '/settings': renderSettingsPage,
    '/report/:id': renderReportPage
};

document.addEventListener('routeChange', async (e) => {
    const { path, param } = e.detail;
    const appDiv = document.getElementById('app');
    
    const pageRenderFn = routes[path];
    
    if(!pageRenderFn) {
        appDiv.innerHTML = '<div class="empty-state"><h1>404 Not Found</h1><a href="#/" class="btn btn-primary mt-4">Go Home</a></div>';
        return;
    }
    
    const isProtected = ['/dashboard', '/detect', '/results/:id', '/history', '/threats', '/settings'].includes(path);
    
    if (isProtected) {
        const contentHtml = await pageRenderFn(param);
        appDiv.innerHTML = renderLayout(contentHtml);
    } else {
        appDiv.innerHTML = await pageRenderFn(param);
    }

    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    document.dispatchEvent(new CustomEvent('pageReady', { detail: { path, param }}));
});

window.showToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconName = 'info';
    if(type === 'success') iconName = 'check-circle';
    if(type === 'error') iconName = 'alert-triangle';
    
    toast.innerHTML = `<i data-lucide="${iconName}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    if(window.lucide) window.lucide.createIcons({root: toast});
    
    setTimeout(() => {
        toast.classList.add('fadeOut');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
};

router.init();

import { api } from '../api.js';
import { store } from '../store.js';
import { router } from '../router.js';

export const renderLoginPage = async () => {
    // Add event listener binding once the page renders
    document.addEventListener('pageReady', (e) => {
        if (e.detail.path !== '/login') return;
        
        const form = document.getElementById('login-form');
        const btn = document.getElementById('login-btn');
        
        form?.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            btn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Authenticating...';
            btn.disabled = true;
            btn.classList.add('loading');
            if(window.lucide) window.lucide.createIcons({root: btn});
            
            try {
                const email = form.email.value;
                const password = form.password.value;
                const { user, token } = await api.login(email, password);
                
                store.login(user, token);
                window.showToast('Login successful', 'success');
                router.navigate('/dashboard');
            } catch (err) {
                window.showToast(err.message || 'Login failed', 'error');
                btn.innerHTML = 'Log In';
                btn.disabled = false;
                btn.classList.remove('loading');
            }
        });
    }, { once: true });

    return `
        <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px;">
            <div class="card" style="width: 100%; max-width: 400px;">
                <h2 style="text-align: center; color: var(--accent-cyan); margin-bottom: 24px;">RAVENEYE LOGIN</h2>
                <form id="login-form">
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" name="email" class="form-input" required placeholder="admin@raveneye.ai" value="admin@raveneye.ai" />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" name="password" class="form-input" required placeholder="••••••••" value="password" />
                    </div>
                    <button type="submit" id="login-btn" class="btn btn-primary w-full mt-4">Log In</button>
                </form>
            </div>
        </div>
    `;
};

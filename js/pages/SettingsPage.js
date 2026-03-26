import { store } from '../store.js';
import { router } from '../router.js';

export const renderSettingsPage = async () => {
    document.addEventListener('pageReady', async (e) => {
        if (e.detail.path !== '/settings') return;
        
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                store.logout();
                window.showToast('Logged out successfully', 'success');
                router.navigate('/login');
            });
        }
        
        const profileForm = document.getElementById('profile-form');
        if(profileForm) {
            profileForm.addEventListener('submit', (ev) => {
                ev.preventDefault();
                const btn = document.getElementById('profile-save-btn');
                btn.innerHTML = 'Saving...';
                btn.disabled = true;
                setTimeout(() => {
                    btn.innerHTML = 'Save Profile';
                    btn.disabled = false;
                    window.showToast('Profile updated.', 'success');
                }, 800);
            });
        }

        const revealBtn = document.getElementById('reveal-api-key');
        const apiKeyInput = document.getElementById('api-key-input');
        if(revealBtn && apiKeyInput) {
            revealBtn.addEventListener('click', () => {
                if(apiKeyInput.type === 'password') {
                    apiKeyInput.type = 'text';
                    revealBtn.innerText = 'Hide';
                } else {
                    apiKeyInput.type = 'password';
                    revealBtn.innerText = 'Reveal';
                }
            });
        }
    }, { once: true });

    const user = store.state.user || { name: 'Analyst', email: 'analyst@raveneye.ai', useCase: 'Security Research', apiKey: 'rev_live_1234567890abcdef' };

    return `
        <div class="container" style="padding-top: 40px; max-width: 1000px;">
            <header style="margin-bottom: 32px;">
                <h1 style="margin-bottom: 8px;">Settings</h1>
                <p class="text-muted text-lg">Manage your account, preferences, and API access.</p>
            </header>
            
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div class="md:col-span-1 hidden md:flex flex-col gap-2">
                    <div class="nav-item active rounded-md bg-bg-elevated p-3 pl-4 font-bold border-l-4 border-cyan">Profile</div>
                    <div class="nav-item text-muted p-3 pl-4">Notifications</div>
                    <div class="nav-item text-muted p-3 pl-4">Privacy</div>
                    <div class="nav-item text-muted p-3 pl-4">API Access</div>
                    <div class="nav-item text-red p-3 pl-4 mt-8 font-bold">Danger Zone</div>
                </div>
                
                <div class="md:col-span-3 flex flex-col gap-8">
                    <!-- Profile -->
                    <div class="card">
                        <h3 class="mb-4 text-cyan">Profile</h3>
                        <div class="flex items-center gap-6 mb-6 pb-6 border-b border-dim">
                            <div style="width:80px; height:80px; border-radius:50%; background: var(--bg-elevated); border: 2px solid var(--border-dim); display:flex; align-items:center; justify-content:center; font-size: 24px; font-weight:700; color:var(--text-muted);">
                                ${user.name.split(' ').map(n=>n[0]).join('')}
                            </div>
                            <div>
                                <h4 class="mb-1">${user.name}</h4>
                                <div class="text-muted">${user.email}</div>
                            </div>
                        </div>
                        <form id="profile-form">
                            <div class="grid grid-cols-2 gap-4 mb-4">
                                <div class="form-group">
                                    <label class="form-label">Full Name</label>
                                    <input type="text" class="form-input" value="${user.name}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label flex items-center gap-2">Email <i data-lucide="lock" style="width:12px;"></i></label>
                                    <input type="email" class="form-input text-muted" value="${user.email}" readonly style="cursor:not-allowed;">
                                </div>
                            </div>
                            <div class="form-group mb-6">
                                <label class="form-label">Use Case</label>
                                <select class="form-input">
                                    <option ${user.useCase === 'Personal' ? 'selected' : ''}>Personal</option>
                                    <option ${user.useCase === 'Security Research' ? 'selected' : ''}>Security Research</option>
                                    <option ${user.useCase === 'Journalism' ? 'selected' : ''}>Journalism</option>
                                    <option ${user.useCase === 'Enterprise' ? 'selected' : ''}>Enterprise</option>
                                </select>
                            </div>
                            <button type="submit" id="profile-save-btn" class="btn btn-primary">Save Profile</button>
                        </form>
                    </div>

                    <!-- API Access -->
                    <div class="card">
                        <h3 class="mb-4 text-cyan">API Access</h3>
                        <p class="text-muted text-sm mb-4">Integrate RavenEye AI into your own applications. Keep your key secure.</p>
                        <div class="form-group">
                            <label class="form-label">Live API Key</label>
                            <div class="flex gap-2">
                                <input type="password" id="api-key-input" class="form-input font-mono flex-1" value="${user.apiKey}" readonly>
                                <button type="button" id="reveal-api-key" class="btn btn-secondary">Reveal</button>
                                <button type="button" class="btn btn-secondary" onclick="showToast('Key copied', 'success')"><i data-lucide="copy"></i></button>
                            </div>
                        </div>
                        <div class="mt-4">
                            <button class="btn btn-danger text-sm">Regenerate API Key</button>
                        </div>
                    </div>

                    <!-- Danger Zone -->
                    <div class="card border-red" style="border-color: var(--accent-red);">
                        <h3 class="mb-4 text-red">Danger Zone</h3>
                        <button id="logout-btn" class="btn btn-secondary w-full mb-4">Log Out</button>
                        <button class="btn btn-danger w-full">Delete Account</button>
                    </div>
                </div>
            </div>
        </div>
    `;
};
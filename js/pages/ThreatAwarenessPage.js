import { api } from '../api.js';

export const renderThreatAwarenessPage = async () => {
    
    document.addEventListener('pageReady', async (e) => {
        if (e.detail.path !== '/threats') return;
        
        const feedDiv = document.getElementById('threat-feed');
        try {
            const threats = await api.getThreatFeed();
            feedDiv.innerHTML = threats.map(t => {
                const isCrit = t.severity === 'critical';
                const isHigh = t.severity === 'high';
                const sevColor = isCrit ? 'var(--accent-red)' : isHigh ? 'var(--accent-amber)' : 'var(--accent-cyan)';
                
                return `
                <div class="card mb-4 border-l-4" style="border-left-color: ${sevColor}">
                    <div class="flex justify-between items-start mb-2">
                        <span style="font-size: 10px; font-weight: bold; padding: 2px 8px; border-radius: 4px; background: var(--bg-elevated); color: ${sevColor}; font-family: var(--font-heading); letter-spacing: 0.05em; text-transform: uppercase;">${t.category}</span>
                        <span class="text-xs font-bold" style="color: ${sevColor};">${t.severity.toUpperCase()}</span>
                    </div>
                    <h3 class="mb-2" style="font-size: 18px;">${t.headline}</h3>
                    <p class="text-muted text-sm mb-4 line-clamp-2">${t.headline} - Threat intelligence reports indicating an uptick in synthetic media campaigns utilizing advanced generative models to bypass standard verification checks.</p>
                    <div class="flex justify-between items-center mt-2">
                        <span class="text-xs text-muted">${t.source} &bull; ${t.date}</span>
                        <button class="btn btn-ghost text-xs" style="padding: 0;">Read More &rarr;</button>
                    </div>
                </div>
                `
            }).join('');
        } catch(err) {
            feedDiv.innerHTML = `<div class="empty-state text-red">Failed to load intel stream</div>`;
        }
    }, { once: true });

    return `
        <div class="container" style="padding-top: 40px;">
            <header style="margin-bottom: 32px;">
                <h1 style="margin-bottom: 8px;">Threat Awareness</h1>
                <p class="text-muted text-lg">Stay informed about deepfake threats and synthetic media misuse.</p>
            </header>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div class="card bg-red-dim border-red" style="border-color: rgba(255,59,59,0.3)">
                    <div class="text-red font-bold text-sm mb-2">CRITICAL THREATS</div>
                    <div class="text-3xl font-heading font-bold">12</div>
                </div>
                <div class="card">
                    <div class="text-muted font-bold text-sm mb-2">NEW INCIDENTS (MONTH)</div>
                    <div class="text-3xl font-heading font-bold text-primary">84</div>
                </div>
                <div class="card">
                    <div class="text-muted font-bold text-sm mb-2">EST. IMPACT</div>
                    <div class="text-3xl font-heading font-bold text-amber">$25B</div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2">
                    <div class="flex gap-2 mb-6" style="overflow-x: auto; padding-bottom: 8px;">
                        <span class="tab bg-bg-elevated border-cyan px-4 py-1 rounded-full text-sm font-bold" style="border: 1px solid var(--accent-cyan);">All</span>
                        <span class="tab bg-bg-elevated text-muted px-4 py-1 rounded-full text-sm border-dim" style="border: 1px solid var(--border-dim); white-space:nowrap;">Financial Fraud</span>
                        <span class="tab bg-bg-elevated text-muted px-4 py-1 rounded-full text-sm border-dim" style="border: 1px solid var(--border-dim); white-space:nowrap;">Misinformation</span>
                        <span class="tab bg-bg-elevated text-muted px-4 py-1 rounded-full text-sm border-dim" style="border: 1px solid var(--border-dim); white-space:nowrap;">Identity Theft</span>
                    </div>
                    <div id="threat-feed">
                        <div class="skeleton mb-4" style="height: 150px;"></div>
                        <div class="skeleton mb-4" style="height: 150px;"></div>
                    </div>
                </div>
                
                <div>
                    <h3 class="mb-4">Common Deepfake Types</h3>
                    <div class="flex flex-col gap-4">
                        <div class="card">
                            <div class="flex items-center gap-2 mb-2"><i class="text-cyan" data-lucide="mic"></i> <strong>Voice Cloning</strong></div>
                            <p class="text-sm text-muted">Synthetic voices mimicking executives to authorize fraudulent transfers.</p>
                        </div>
                        <div class="card">
                            <div class="flex items-center gap-2 mb-2"><i class="text-cyan" data-lucide="user"></i> <strong>Face Swapping</strong></div>
                            <p class="text-sm text-muted">Replacing a person's face in high-quality video to spread misinformation.</p>
                        </div>
                        <div class="card">
                            <div class="flex items-center gap-2 mb-2"><i class="text-cyan" data-lucide="image"></i> <strong>GAN Generation</strong></div>
                            <p class="text-sm text-muted">Fully artificial scenes created to influence public markets or opinions.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
};
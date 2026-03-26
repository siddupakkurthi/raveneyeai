import { api } from '../api.js';
import { store } from '../store.js';

export const renderDashboardPage = async () => {
    // Show a skeleton while loading
    setTimeout(async () => {
        const dashboardDiv = document.getElementById('dashboard-content');
        if(!dashboardDiv) return;
        
        try {
            const [stats, recentScans, threats] = await Promise.all([
                api.getDashboardStats(),
                api.getRecentScans(),
                api.getThreatFeed()
            ]);
            
            // Build Stats
            const statsHtml = `
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div class="card">
                        <div class="flex items-center gap-2 text-muted mb-2"><i data-lucide="activity"></i> Total Scans</div>
                        <div style="font-size: 2rem; font-family: var(--font-heading); font-weight: 700;">${stats.totalScans}</div>
                    </div>
                    <div class="card">
                        <div class="flex items-center gap-2 text-muted mb-2"><i data-lucide="alert-triangle"></i> Deepfakes</div>
                        <div style="font-size: 2rem; font-family: var(--font-heading); font-weight: 700; color: var(--accent-red);">${stats.deepfakesDetected}</div>
                    </div>
                    <div class="card">
                        <div class="flex items-center gap-2 text-muted mb-2"><i data-lucide="check-circle"></i> Authentic</div>
                        <div style="font-size: 2rem; font-family: var(--font-heading); font-weight: 700; color: var(--accent-green);">${stats.authenticMedia}</div>
                    </div>
                    <div class="card">
                        <div class="flex items-center gap-2 text-muted mb-2"><i data-lucide="percent"></i> Avg Confidence</div>
                        <div style="font-size: 2rem; font-family: var(--font-heading); font-weight: 700;">${stats.avgConfidence}%</div>
                    </div>
                </div>
            `;
            
            // Build Quick Actions
            const actionsHtml = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div class="card interactive card-glow" onclick="window.location.hash='#/detect'">
                        <div class="flex items-center gap-4">
                            <div style="background: rgba(0,212,255,0.1); padding: 12px; border-radius: 50%;"><i data-lucide="upload" class="text-cyan"></i></div>
                            <div>
                                <h3 style="margin-bottom: 4px;">Analyse Media Now</h3>
                                <div class="text-muted">Upload image, video or audio for forensic scan.</div>
                            </div>
                        </div>
                    </div>
                    <div class="card interactive" onclick="window.location.hash='#/detect?mode=url'">
                        <div class="flex items-center gap-4">
                            <div style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 50%;"><i data-lucide="link" class="text-muted"></i></div>
                            <div>
                                <h3 style="margin-bottom: 4px;">Scan a URL</h3>
                                <div class="text-muted">Provide a public link to analyze media instantly.</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Build Recent Scans Table
            const renderBadge = (res) => {
                if(res === 'deepfake') return `<span style="padding: 4px 8px; background: rgba(255,59,59,0.1); border: 1px solid var(--accent-red); color: var(--accent-red); border-radius: 4px; font-size: 12px; font-weight: bold;">DEEPFAKE</span>`;
                if(res === 'authentic') return `<span style="padding: 4px 8px; background: rgba(0,255,136,0.1); border: 1px solid var(--accent-green); color: var(--accent-green); border-radius: 4px; font-size: 12px; font-weight: bold;">AUTHENTIC</span>`;
                return `<span style="padding: 4px 8px; background: rgba(255,179,71,0.1); border: 1px solid var(--accent-amber); color: var(--accent-amber); border-radius: 4px; font-size: 12px; font-weight: bold;">UNCERTAIN</span>`;
            };
            
            const tableRowsHtml = recentScans.map(s => `
                <tr style="border-bottom: 1px solid var(--border-dim);">
                    <td style="padding: 12px;"><i data-lucide="${s.thumbnail === 'video' ? 'film' : s.thumbnail === 'audio' ? 'music' : 'image'}"></i></td>
                    <td style="padding: 12px; font-weight: 500;">${s.fileName}</td>
                    <td style="padding: 12px;">${renderBadge(s.result)}</td>
                    <td style="padding: 12px;" class="mono">${s.confidence}%</td>
                    <td style="padding: 12px;" class="text-muted">${s.date}</td>
                    <td style="padding: 12px; text-align: right;"><a href="#/results/${s.id}" class="btn btn-ghost" style="padding:4px 8px;">View</a></td>
                </tr>
            `).join('');
            
            const listHtml = `
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="card" style="grid-column: span 2;">
                        <div class="flex justify-between items-center mb-4">
                            <h3>Recent Analyses</h3>
                            <a href="#/history" class="text-cyan text-sm">View All &rarr;</a>
                        </div>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; text-align: left;">
                                <thead>
                                    <tr style="border-bottom: 1px solid var(--border-dim); color: var(--text-muted); font-size: 12px; text-transform: uppercase;">
                                        <th style="padding: 12px;">Type</th>
                                        <th style="padding: 12px;">File Name</th>
                                        <th style="padding: 12px;">Result</th>
                                        <th style="padding: 12px;">Confidence</th>
                                        <th style="padding: 12px;">Date</th>
                                        <th style="padding: 12px;"></th>
                                    </tr>
                                </thead>
                                <tbody>${tableRowsHtml}</tbody>
                            </table>
                        </div>
                    </div>
                    <div class="card">
                        <div class="flex justify-between items-center mb-4">
                            <h3>Threat Feed</h3>
                            <a href="#/threats" class="text-cyan text-sm">More &rarr;</a>
                        </div>
                        <div class="flex flex-col gap-4">
                            ${threats.map(t => `
                                <div style="border-bottom: 1px solid var(--border-dim); padding-bottom: 12px;">
                                    <div style="font-size: 10px; text-transform:uppercase; color: ${t.severity === 'critical' ? 'var(--accent-red)' : 'var(--accent-amber)'}; margin-bottom:4px; font-weight:bold;">${t.category}</div>
                                    <div style="font-weight: 500; font-size: 14px; line-height: 1.4; margin-bottom: 6px;">${t.headline}</div>
                                    <div class="flex justify-between items-center">
                                        <span class="text-muted" style="font-size: 12px;">${t.source}</span>
                                        <span class="text-dim mono" style="font-size: 11px;">${t.date}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
            
            // Bottom Chart
            const chartHtml = `
                <div class="card mb-8">
                    <h3 class="mb-4">Detection Accuracy Overview</h3>
                    <div style="max-width: 300px; margin: 0 auto; padding: 20px;">
                        <canvas id="accuracyChart"></canvas>
                    </div>
                </div>
            `;
            
            dashboardDiv.innerHTML = statsHtml + actionsHtml + listHtml + chartHtml;
            
            if(window.lucide) window.lucide.createIcons({root: dashboardDiv});
            
            // Render Chart
            const ctx = document.getElementById('accuracyChart');
            if(ctx && window.Chart) {
                new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Authentic', 'Deepfake', 'Uncertain'],
                        datasets: [{
                            data: [stats.authenticMedia, stats.deepfakesDetected, stats.uncertain || 0],
                            backgroundColor: ['#00ff88', '#ff3b3b', '#ffb347'],
                            borderWidth: 0,
                            hoverOffset: 4
                        }]
                    },
                    options: {
                        cutout: '75%',
                        plugins: {
                            legend: { position: 'bottom', labels: { color: '#e8eaf0' } }
                        }
                    }
                });
            }
            
        } catch(e) {
            dashboardDiv.innerHTML = `<div class="empty-state"><h3>Failed to load dashboard</h3><button class="btn btn-secondary mt-4" onclick="window.location.reload()">Retry</button></div>`;
        }
    }, 0);

    const userName = store.state.user ? store.state.user.name.split(' ')[0] : 'Analyst';

    return `
        <div class="container" style="padding-top: 40px;">
            <header style="margin-bottom: 32px;">
                <h1 style="margin-bottom: 8px;">Welcome back, ${userName}.</h1>
                <p class="text-muted text-lg">Your forensic activity overview.</p>
            </header>
            
            <div id="dashboard-content">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div class="skeleton" style="height: 100px;"></div>
                    <div class="skeleton" style="height: 100px;"></div>
                    <div class="skeleton" style="height: 100px;"></div>
                    <div class="skeleton" style="height: 100px;"></div>
                </div>
                <div class="skeleton mb-8" style="height: 140px;"></div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="skeleton" style="grid-column: span 2; height: 300px;"></div>
                    <div class="skeleton" style="height: 300px;"></div>
                </div>
            </div>
        </div>
    `;
};
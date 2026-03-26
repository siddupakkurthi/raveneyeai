import { api } from '../api.js';

export const renderHistoryPage = async () => {
    document.addEventListener('pageReady', async (e) => {
        if (e.detail.path !== '/history') return;
        
        const historyList = document.getElementById('history-list');
        try {
            const scans = await api.getHistory();
            
            if(!scans.length) {
                historyList.innerHTML = `
                    <div class="empty-state">
                        <i data-lucide="scan" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 16px;"></i>
                        <h3>No scans yet.</h3>
                        <p class="text-muted mt-2 mb-6">Upload your first media to begin analysis.</p>
                        <a href="#/detect" class="btn btn-primary">Analyse Media Now</a>
                    </div>
                `;
            } else {
                historyList.innerHTML = scans.map(s => {
                    const isDeepfake = s.result === 'deepfake';
                    const isAuthentic = s.result === 'authentic';
                    const badgeHtml = isDeepfake 
                        ? `<span class="bg-red-dim text-red" style="padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; border: 1px solid var(--accent-red);">DEEPFAKE</span>`
                        : isAuthentic
                        ? `<span class="bg-green-dim text-green" style="padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; border: 1px solid var(--accent-green);">AUTHENTIC</span>`
                        : `<span class="bg-amber-dim text-amber" style="padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; border: 1px solid var(--accent-amber);">UNCERTAIN</span>`;
                        
                    return `
                    <div class="card interactive flex flex-col justify-between" onclick="window.location.hash='#/results/${s.id}'" style="padding: 16px;">
                        <div class="flex items-start justify-between mb-4">
                            <div class="flex items-center gap-3 w-full">
                                <div style="background: var(--bg-elevated); width: 48px; height: 48px; border-radius: 8px; display:flex; align-items:center; justify-content:center;">
                                    <i data-lucide="${s.thumbnail==='video' ? 'film' : s.thumbnail==='audio' ? 'music' : 'image'}"></i>
                                </div>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${s.fileName}">${s.fileName}</div>
                                    <div class="text-xs text-muted mt-1">${s.date}</div>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            ${badgeHtml}
                            <div class="mono text-sm ${isDeepfake?'text-red':isAuthentic?'text-green':'text-amber'}">${s.confidence}%</div>
                        </div>
                    </div>`
                }).join('');
            }
            if(window.lucide) window.lucide.createIcons({root: historyList});
        } catch(err) {
            historyList.innerHTML = `<div class="empty-state text-red">Error loading history</div>`;
        }
    }, { once: true });

    return `
        <div class="container" style="padding-top: 40px;">
            <header style="margin-bottom: 32px;">
                <h1 style="margin-bottom: 8px;">Scan History</h1>
                <p class="text-muted text-lg">All your past forensic analyses.</p>
            </header>
            
            <div class="card mb-8 p-4 flex gap-4" style="flex-wrap: wrap;">
                <input type="text" class="form-input" placeholder="Search by file name..." style="flex: 1; min-width: 250px;">
                <select class="form-input" style="width: 150px;">
                    <option>All Types</option>
                    <option>Image</option>
                    <option>Video</option>
                    <option>Audio</option>
                </select>
                <select class="form-input" style="width: 150px;">
                    <option>All Results</option>
                    <option>Deepfake</option>
                    <option>Authentic</option>
                </select>
            </div>

            <div id="history-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div class="skeleton" style="height: 140px;"></div>
                <div class="skeleton" style="height: 140px;"></div>
                <div class="skeleton" style="height: 140px;"></div>
                <div class="skeleton" style="height: 140px;"></div>
            </div>
        </div>
    `;
};
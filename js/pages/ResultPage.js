import { api } from '../api.js';

export const renderResultPage = async (id) => {
    document.addEventListener('pageReady', async (e) => {
        if (e.detail.path !== '/results/:id') return;
        
        const container = document.getElementById('result-content');
        try {
            const data = await api.getScanResult(id);
            renderResult(data, container);
        } catch(err) {
            container.innerHTML = `<div class="empty-state"><h3>Error loading result</h3><a href="#/dashboard" class="btn btn-primary mt-4">Go Home</a></div>`;
        }
    }, { once: true });

    const renderResult = (data, container) => {
        const isDeepfake = data.result === 'deepfake';
        const isAuthentic = data.result === 'authentic';
        const color = isDeepfake ? 'var(--accent-red)' : isAuthentic ? 'var(--accent-green)' : 'var(--accent-amber)';
        const bg = isDeepfake ? 'rgba(255,59,59,0.1)' : isAuthentic ? 'rgba(0,255,136,0.1)' : 'rgba(255,179,71,0.1)';
        const badgeLabel = isDeepfake ? '⬡ DEEPFAKE DETECTED' : isAuthentic ? '⬡ AUTHENTIC MEDIA' : '⬡ UNCERTAIN MEDIA';

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8" style="grid-template-columns: 1fr 1.2fr;">
                <div class="flex flex-col gap-6">
                    <div class="card p-0 overflow-hidden relative" style="min-height: 350px; display:flex; align-items:center; justify-content:center; background: #000; border-radius: var(--radius-xl);">
                        <div id="anomaly-map" style="position: absolute; inset:0; pointer-events:none; z-index: 10; opacity: 1; transition: opacity 0.3s; background: radial-gradient(circle at 40% 30%, rgba(255,59,59,0.4) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(255,179,71,0.3) 0%, transparent 30%); mix-blend-mode: screen;"></div>
                        <i data-lucide="${data.type === 'video' ? 'video' : data.type==='audio' ? 'music' : 'image'}" style="width: 64px; height: 64px; color: var(--text-dim);"></i>
                        <button id="toggle-anomaly" class="btn btn-secondary" style="position:absolute; bottom:16px; right:16px; z-index:20; padding:6px 16px; font-size:12px; border-radius: 8px; font-weight: bold; background: var(--bg-elevated);">Hide Anomaly Map</button>
                    </div>
                    <div class="card">
                        <div class="mono text-sm text-primary flex flex-col gap-3">
                            <div class="flex justify-between"><span class="text-muted">Scan ID:</span> ${data.id}</div>
                            <div class="flex justify-between"><span class="text-muted">File Name:</span> ${data.fileName}</div>
                            <div class="flex justify-between"><span class="text-muted">Analysis Date:</span> ${new Date(data.createdAt).toLocaleDateString()}</div>
                            <div class="flex justify-between"><span class="text-muted">Models Used:</span> CNN-v3, FreqNet</div>
                        </div>
                    </div>
                </div>
                
                <div class="flex flex-col gap-6">
                    <div class="card card-glow text-center" style="border-top-color: ${color}">
                        <div style="display:inline-block; padding:8px 24px; border: 1px solid ${color}; color: ${color}; background: ${bg}; border-radius: 6px; font-weight: 700; letter-spacing: 0.05em; font-family: var(--font-heading);" class="mb-4">
                            ${badgeLabel}
                        </div>
                        <div style="position:relative; width:220px; height:220px; margin: 0 auto; display:flex; align-items:center; justify-content:center;">
                            <canvas id="gaugeChart"></canvas>
                            <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; margin-top:20px;">
                                <div style="font-size: 3rem; font-family: var(--font-heading); font-weight:700; color:${color}; line-height:1;">${data.overallConfidence}%</div>
                                <div class="text-muted text-sm mt-1">Confidence</div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <h3 class="mb-4">Analysis Breakdown</h3>
                        <div style="max-width: 320px; margin: 0 auto 32px auto;">
                            <canvas id="radarChart"></canvas>
                        </div>
                        <div class="flex flex-col gap-4">
                            ${Object.entries(data.detectionScores).map(([key, val]) => {
                                const barColor = val > 70 ? 'var(--accent-red)' : val > 40 ? 'var(--accent-amber)' : 'var(--accent-green)';
                                return `
                                <div class="flex justify-between items-center text-sm">
                                    <div style="width: 140px; text-transform: capitalize; font-weight: 500;">${key.replace(/([A-Z])/g, ' $1')}</div>
                                    <div style="flex:1; margin: 0 16px; background: var(--border-dim); height: 6px; border-radius: 3px; overflow:hidden;">
                                        <div style="width: ${val}%; background: ${barColor}; height:100%; box-shadow: 0 0 8px ${barColor};"></div>
                                    </div>
                                    <div class="mono" style="width: 30px; text-align:right;">${val}</div>
                                </div>
                                `
                            }).join('')}
                        </div>
                    </div>

                    <div class="card">
                        <h3 class="mb-3">AI Forensic Explanation</h3>
                        <p class="text-muted" style="line-height:1.7; font-size: 14px;">${data.explanation}</p>
                    </div>

                    <div class="flex gap-4">
                        <button class="btn btn-primary flex-1" onclick="window.location.hash='#/report/${data.id}'"><i data-lucide="download"></i> Download Report</button>
                        <button class="btn btn-secondary flex-1" onclick="showToast('Link copied to clipboard', 'success')"><i data-lucide="share-2"></i> Share Result</button>
                    </div>
                </div>
            </div>
        `;
        if(window.lucide) window.lucide.createIcons({root: container});

        const gaugeCtx = document.getElementById('gaugeChart');
        if(gaugeCtx && window.Chart) {
            new Chart(gaugeCtx, {
                type: 'doughnut',
                data: {
                    datasets: [{
                        data: [data.overallConfidence, 100 - data.overallConfidence],
                        backgroundColor: [color, 'rgba(255,255,255,0.05)'],
                        borderWidth: 0,
                        circumference: 240,
                        rotation: -120,
                        borderRadius: 4
                    }]
                },
                options: { cutout: '85%', plugins: { tooltip: { enabled: false }, legend: { display: false } }, responsive: true, maintainAspectRatio: true }
            });
        }

        const radarCtx = document.getElementById('radarChart');
        if(radarCtx && window.Chart) {
            new Chart(radarCtx, {
                type: 'radar',
                data: {
                    labels: ['GAN Artifact', 'Facial Landmark', 'Freq Anomaly', 'Compression', 'Temporal', 'Metadata'],
                    datasets: [{
                        label: 'Detected Anomaly',
                        data: Object.values(data.detectionScores),
                        backgroundColor: 'rgba(255, 59, 59, 0.2)',
                        borderColor: 'var(--accent-red)',
                        pointBackgroundColor: 'var(--accent-red)',
                        borderWidth: 2
                    }]
                },
                options: {
                    plugins: { legend: { display: false } },
                    scales: { r: { min: 0, max: 100, ticks: { display: false }, grid: { color: 'var(--border-dim)' }, angleLines: { color: 'var(--border-dim)' }, pointLabels: { color: 'var(--text-muted)', font: { size: 11, family: 'Inter' } } } }
                }
            });
        }

        const toggleBtn = document.getElementById('toggle-anomaly');
        const anomalyMap = document.getElementById('anomaly-map');
        if(toggleBtn && anomalyMap) {
            let visible = true;
            toggleBtn.addEventListener('click', () => {
                visible = !visible;
                anomalyMap.style.opacity = visible ? '1' : '0';
                toggleBtn.innerText = visible ? 'Hide Anomaly Map' : 'Show Anomaly Map';
            });
        }
    };

    return `
        <div class="container" style="padding-top: 40px;">
            <div class="text-sm font-bold text-cyan mb-8" style="font-family: var(--font-heading); letter-spacing: 0.05em;"><a href="#/history" style="color: inherit;">&larr; HISTORY</a> / RESULT #${id}</div>
            <div id="result-content">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="skeleton" style="height: 600px;"></div>
                    <div class="skeleton" style="height: 600px;"></div>
                </div>
            </div>
        </div>
    `;
};
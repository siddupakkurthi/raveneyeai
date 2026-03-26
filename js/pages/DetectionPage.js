import { api } from '../api.js';
import { router } from '../router.js';

export const renderDetectionPage = async () => {
    
    document.addEventListener('pageReady', (e) => {
        if (e.detail.path !== '/detect') return;
        
        const tabs = document.querySelectorAll('.tab');
        const uploadPanel = document.getElementById('upload-panel');
        const urlPanel = document.getElementById('url-panel');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active', 'bg-bg-elevated', 'border-cyan'));
                tab.classList.add('active', 'bg-bg-elevated', 'border-cyan');
                
                if (tab.dataset.target === 'upload') {
                    uploadPanel.style.display = 'block';
                    urlPanel.style.display = 'none';
                } else {
                    uploadPanel.style.display = 'none';
                    urlPanel.style.display = 'block';
                }
            });
        });

        // Advanced Options Toggle
        const advancedToggle = document.getElementById('advanced-toggle');
        const advancedPanel = document.getElementById('advanced-panel');
        advancedToggle.addEventListener('click', () => {
            if (advancedPanel.style.display === 'none') {
                advancedPanel.style.display = 'block';
                advancedToggle.innerHTML = 'Advanced Options &#9652;';
            } else {
                advancedPanel.style.display = 'none';
                advancedToggle.innerHTML = 'Advanced Options &#9662;';
            }
        });

        // Drag and drop Zone
        const dropZone = document.getElementById('drop-zone');
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.style.display = 'none';
        
        let selectedFile = null;

        dropZone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (ev) => handleFile(ev.target.files[0]));
        
        dropZone.addEventListener('dragover', (ev) => {
            ev.preventDefault();
            dropZone.style.borderColor = 'var(--accent-cyan)';
            dropZone.style.backgroundColor = 'rgba(0,212,255,0.05)';
        });
        dropZone.addEventListener('dragleave', () => {
            dropZone.style.borderColor = 'var(--border-dim)';
            dropZone.style.backgroundColor = 'var(--bg-elevated)';
        });
        dropZone.addEventListener('drop', (ev) => {
            ev.preventDefault();
            dropZone.style.borderColor = 'var(--border-dim)';
            dropZone.style.backgroundColor = 'var(--bg-elevated)';
            if(ev.dataTransfer.files.length) handleFile(ev.dataTransfer.files[0]);
        });
        
        function handleFile(file) {
            if(!file) return;
            selectedFile = file;
            dropZone.innerHTML = `
                <div class="flex items-center gap-4 justify-center">
                    <i data-lucide="file" class="text-cyan"></i>
                    <div>
                        <div style="font-weight:bold;">${file.name}</div>
                        <div class="text-muted text-sm">${(file.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                </div>
            `;
            if(window.lucide) window.lucide.createIcons({root: dropZone});
            document.getElementById('analyze-btn').disabled = false;
        }

        // URL Input
        const urlInput = document.getElementById('url-input');
        urlInput.addEventListener('input', () => {
            selectedFile = urlInput.value ? { type: 'url', value: urlInput.value } : null;
            document.getElementById('analyze-btn').disabled = !selectedFile;
        });

        // Form Submit
        const btn = document.getElementById('analyze-btn');
        btn.addEventListener('click', async () => {
            // Trigger Scan UI
            document.getElementById('detect-container').style.display = 'none';
            const scanningDiv = document.getElementById('scanning-container');
            scanningDiv.style.display = 'block';
            
            // Start scan visually
            try {
                const { scanId } = await api.submitScan(selectedFile);
                
                const steps = [
                    "Loading model weights...",
                    "Extracting pixel-level features...",
                    "Running frequency spectrum analysis...",
                    "Aggregating detection scores..."
                ];
                
                const statusList = document.getElementById('scan-status-list');
                const progressFill = document.getElementById('scan-progress-fill');
                
                for(let i=0; i<steps.length; i++) {
                    await new Promise(r => setTimeout(r, 600));
                    progressFill.style.width = `${(i+1)*25}%`;
                    const li = document.createElement('div');
                    li.className = 'mono text-muted text-sm mb-2';
                    li.innerHTML = `&rdsh; ${steps[i]}`;
                    statusList.appendChild(li);
                }
                
                await api.checkScanStatus(scanId);
                router.navigate(`/results/${scanId}`);
                
            } catch(e) {
                window.showToast('Scan failed', 'error');
                scanningDiv.style.display = 'none';
                document.getElementById('detect-container').style.display = 'block';
            }
        });
        
    }, { once: true });

    return `
        <style>
            .scan-line {
                position: absolute; left: 0; right: 0; top: 0; height: 4px;
                background-color: var(--accent-cyan);
                box-shadow: 0 0 10px var(--accent-cyan);
                animation: scan 2s linear infinite alternate;
            }
            @keyframes scan {
                from { top: 0; }
                to { top: 100%; }
            }
            .tab { cursor: pointer; padding: 8px 16px; border-radius: 20px; border: 1px solid transparent; }
            .border-cyan { border-color: var(--accent-cyan); }
            .bg-bg-elevated { background-color: var(--bg-elevated); }
        </style>
        
        <div class="container" style="padding-top: 40px; max-width: 800px; margin: 0 auto;">
            
            <div id="scanning-container" style="display: none; padding-top: 60px;">
                <div class="card" style="padding: 0; overflow: hidden; position: relative;">
                    <div style="height: 200px; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center;">
                        <i data-lucide="image" style="width: 48px; height: 48px; color: var(--text-dim)"></i>
                    </div>
                    <div class="scan-line"></div>
                </div>
                <div class="mt-8">
                    <div style="background: var(--bg-elevated); height: 8px; border-radius: 4px; overflow: hidden;">
                        <div id="scan-progress-fill" style="height: 100%; background: var(--accent-cyan); width: 0%; transition: width 0.3s;"></div>
                    </div>
                    <div class="flex justify-between text-sm mt-2 font-bold">
                        <span>Running deep analysis...</span>
                    </div>
                    <div id="scan-status-list" class="mt-6" style="padding-left: 12px; border-left: 2px solid var(--border-dim);">
                    </div>
                    <div class="text-center mt-8">
                        <button class="btn btn-ghost" onclick="window.location.reload()">Cancel Analysis</button>
                    </div>
                </div>
            </div>

            <div id="detect-container">
                <header style="margin-bottom: 32px; text-align: center;">
                    <h1>Analyse Media</h1>
                    <p class="text-muted text-lg">Upload a file or paste a URL to begin forensic analysis.</p>
                </header>

                <div class="flex justify-center gap-2 mb-8">
                    <div class="tab bg-bg-elevated border-cyan text-sm font-bold" data-target="upload">Upload File</div>
                    <div class="tab text-muted text-sm font-bold" data-target="url">Paste URL</div>
                </div>
                
                <div id="upload-panel" class="mb-6">
                    <div id="drop-zone" style="background: var(--bg-elevated); border: 2px dashed var(--border-dim); border-radius: 24px; padding: 60px 20px; text-align: center; cursor: pointer; transition: all 0.2s;">
                        <i data-lucide="upload-cloud" style="width: 48px; height: 48px; margin-bottom: 16px; color: var(--text-muted)"></i>
                        <h3 class="mb-2">Drop your file here</h3>
                        <p class="text-muted">Supports: JPG, PNG, GIF, MP4, MOV, MP3, WAV</p>
                    </div>
                </div>
                
                <div id="url-panel" class="mb-6" style="display: none;">
                    <div class="form-input flex items-center gap-4" style="padding: 16px;">
                        <i data-lucide="globe" class="text-muted"></i>
                        <input id="url-input" type="url" placeholder="Paste image, video, or audio URL..." style="flex: 1; background: transparent; border: none; outline: none; color: var(--text-primary); font-size: 16px;">
                    </div>
                </div>

                <div class="card mb-8">
                    <div id="advanced-toggle" style="cursor: pointer; font-weight: 500; font-family: var(--font-heading);">
                        Advanced Options &#9662;
                    </div>
                    <div id="advanced-panel" style="display: none; margin-top: 16px; border-top: 1px solid var(--border-dim); padding-top: 16px;">
                        <label class="flex items-center gap-2 mb-2">
                            <input type="checkbox" checked>
                            <span>Include Frequency Analysis</span>
                        </label>
                        <label class="flex items-center gap-2 mb-2">
                            <input type="checkbox" checked>
                            <span>Include Facial Landmark Analysis</span>
                        </label>
                        <label class="flex items-center gap-2">
                            <input type="checkbox" checked>
                            <span>Include Metadata Inspection</span>
                        </label>
                    </div>
                </div>

                <button id="analyze-btn" class="btn btn-primary w-full" style="padding: 16px; font-size: 1.125rem;" disabled>
                    Run Forensic Analysis
                </button>
            </div>
        </div>
    `;
};
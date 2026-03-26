import { api } from '../api.js';

export const renderReportPage = async (id) => {
    document.addEventListener('pageReady', async (e) => {
        if (e.detail.path !== '/report/:id') return;
        
        // Remove standard body styling for print view
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#000000';
        
        // Return original if navigating away
        const restoreStyles = () => {
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
            document.removeEventListener('routeChange', restoreStyles);
        };
        document.addEventListener('routeChange', restoreStyles);
        
        try {
            const data = await api.getScanResult(id);
            const container = document.getElementById('report-container');
            
            const isDeepfake = data.result === 'deepfake';
            const isAuthentic = data.result === 'authentic';
            const statusColor = isDeepfake ? '#d32f2f' : isAuthentic ? '#2e7d32' : '#ed6c02';
            const statusText = isDeepfake ? 'DEEPFAKE DETECTED' : isAuthentic ? 'AUTHENTIC' : 'UNCERTAIN';
            
            container.innerHTML = `
                <div style="max-width: 800px; margin: 0 auto; padding: 40px; font-family: sans-serif; background: #fff; color: #000;">
                    
                    <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #eee; padding-bottom: 20px; margin-bottom: 30px;">
                        <div>
                            <h1 style="margin: 0; font-size: 24px; color: #1976d2;">RAVENEYE AI</h1>
                            <div style="color: #666; font-size: 14px; margin-top: 4px;">Forensic Analysis Report</div>
                        </div>
                        <div style="text-align: right; font-size: 12px; color: #666; font-family: monospace;">
                            <div>Scan ID: ${data.id}</div>
                            <div>Date: ${new Date(data.createdAt).toLocaleString()}</div>
                            <div>Analyst: Admin</div>
                        </div>
                    </div>

                    <div style="margin-bottom: 40px;">
                        <h2 style="font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 16px;">Executive Summary</h2>
                        <div style="display: flex; gap: 24px; align-items: center;">
                            <div style="padding: 16px 24px; border: 2px solid ${statusColor}; color: ${statusColor}; border-radius: 8px; font-weight: bold; text-align: center; display: inline-block;">
                                <div style="font-size: 14px; margin-bottom: 4px;">RESULT</div>
                                <div style="font-size: 20px;">${statusText}</div>
                            </div>
                            <div>
                                <div style="font-size: 32px; font-weight: bold; color: ${statusColor};">${data.overallConfidence}%</div>
                                <div style="color: #666; font-size: 14px;">Overall Confidence Score</div>
                            </div>
                            <div style="flex:1; padding-left: 20px;">
                                <p style="font-size: 14px; line-height: 1.5; color: #333;">${data.explanation}</p>
                            </div>
                        </div>
                    </div>

                    <div style="margin-bottom: 40px;">
                        <h2 style="font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 16px;">Media Information</h2>
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left;">
                            <tr style="border-bottom: 1px solid #eee;">
                                <th style="padding: 12px; color: #666; font-weight: normal; width: 30%;">File Name</th>
                                <td style="padding: 12px; font-weight: 500;">${data.fileName}</td>
                            </tr>
                            <tr style="border-bottom: 1px solid #eee;">
                                <th style="padding: 12px; color: #666; font-weight: normal;">Media Type</th>
                                <td style="padding: 12px; font-weight: 500; text-transform: uppercase;">${data.type}</td>
                            </tr>
                            <tr style="border-bottom: 1px solid #eee;">
                                <th style="padding: 12px; color: #666; font-weight: normal;">Models Used</th>
                                <td style="padding: 12px; font-weight: 500;">CNN-v3, FreqNet, FaceMesh</td>
                            </tr>
                        </table>
                    </div>

                    <div style="margin-bottom: 40px;">
                        <h2 style="font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 16px;">Detection Scores Breakdown</h2>
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left;">
                            <thead>
                                <tr style="background: #f5f5f5;">
                                    <th style="padding: 12px;">Vector</th>
                                    <th style="padding: 12px;">Score (0-100)</th>
                                    <th style="padding: 12px;">Risk Level</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Object.entries(data.detectionScores).map(([key, val]) => {
                                    const risk = val > 70 ? 'High Risk' : val > 40 ? 'Moderate' : 'Low Risk';
                                    const cColor = val > 70 ? '#d32f2f' : val > 40 ? '#ed6c02' : '#2e7d32';
                                    return `
                                    <tr style="border-bottom: 1px solid #eee;">
                                        <td style="padding: 12px; text-transform: capitalize;">${key.replace(/([A-Z])/g, ' $1')}</td>
                                        <td style="padding: 12px; font-family: monospace;">${val}</td>
                                        <td style="padding: 12px; color: ${cColor}; font-weight: bold;">${risk}</td>
                                    </tr>
                                    `
                                }).join('')}
                            </tbody>
                        </table>
                    </div>

                    <div style="margin-bottom: 40px;">
                        <h2 style="font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 16px;">Recommendations</h2>
                        <ul style="padding-left: 20px; font-size: 14px; line-height: 1.6; color: #333;">
                            ${isDeepfake 
                                ? '<li><strong>Do not share this media.</strong> It exhibits clear signs of synthetic generation.</li><li>Report this content to the hosting platform.</li><li>Retain this report ID for auditing and compliance tracking.</li>'
                                : '<li>Media appears unaltered based on current AI detection thresholds.</li><li>Exercise normal caution and verify the source context.</li>'
                            }
                        </ul>
                    </div>
                    
                    <div style="margin-top: 60px; text-align: center; color: #999; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px;">
                        Generated by RavenEye AI. This report is for informational purposes only. Scan ID: ${data.id}
                    </div>
                </div>
                
                <div class="no-print" style="position: fixed; top: 20px; right: 20px; display: flex; gap: 10px;">
                    <button class="btn btn-secondary" style="background:#fff; color:#000; border: 1px solid #ccc;" onclick="window.history.back()">Back</button>
                    <button class="btn btn-primary" onclick="window.print()">Print / PDF</button>
                </div>
                
                <style>
                    @media print {
                        .no-print { display: none !important; }
                        body { background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    }
                </style>
            `;
        } catch(err) {
            document.getElementById('report-container').innerHTML = `<h3>Error loading report</h3>`;
        }
    }, { once: true });

    return `<div id="report-container" style="min-height: 100vh; background: #fff; width: 100vw; position: absolute; left: 0; top: 0; z-index: 1000;"><div style="padding: 40px; text-align: center; color: #000;">Loading report...</div></div>`;
};
import { MOCK_USER, MOCK_SCANS, MOCK_STATS, MOCK_THREATS } from './mockData.js';

const delay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async login(email, password) {
    await delay();
    if(email && password) {
      return { user: MOCK_USER, token: 'fake-jwt-token-123' };
    }
    throw new Error('Invalid credentials');
  },
  async register(data) {
    await delay();
    return { user: { ...MOCK_USER, name: data.name, email: data.email }, token: 'fake-jwt-token-456' };
  },
  async getDashboardStats() {
    await delay();
    return MOCK_STATS;
  },
  async getRecentScans() {
    await delay();
    return MOCK_SCANS.slice(0, 5);
  },
  async getThreatFeed() {
    await delay();
    return MOCK_THREATS;
  },
  async getHistory() {
    await delay();
    return MOCK_SCANS;
  },
  async submitScan(formData) {
    await delay(500);
    return { scanId: 'scan_' + Math.floor(Math.random()*1000), status: 'queued' };
  },
  async checkScanStatus(id) {
    await delay(500);
    return { status: 'complete', progress: 100, scanId: id }; // We handle the polling logic in the view
  },
  async getScanResult(id) {
    await delay();
    const result = MOCK_SCANS.find(s => s.id === id) || {
      id, fileName: 'Unknown', result: 'deepfake', confidence: 99.9, type: 'unknown'
    };
    return {
      ...result,
      overallConfidence: result.confidence,
      detectionScores: {
        ganArtifact: 88,
        facialLandmark: 92,
        frequencyAnomaly: 85,
        compressionInconsistency: 70,
        temporalIncoherence: 95,
        metadataMismatch: 60
      },
      explanation: "The model detected significant GAN-generated facial blending artifacts around the eye and jaw regions. Frequency domain analysis revealed unnatural high-frequency patterns consistent with known deepfake signatures.",
      createdAt: new Date().toISOString()
    };
  }
};

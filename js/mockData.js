export const MOCK_USER = {
  id: 'u_12345',
  name: 'Alex Mercer',
  email: 'alex.mercer@example.com',
  useCase: 'Security Research',
  apiKey: 'rev_live_1234567890abcdef',
  preferences: {
      emailReports: true,
      weeklyDigest: true,
      loginAlerts: true,
      dataSharing: false,
  }
};

export const MOCK_SCANS = [
  { id: 'scan_882', fileName: 'ceo_speech_q3.mp4', type: 'video', result: 'deepfake', confidence: 94.2, date: '2 hours ago', thumbnail: 'video' },
  { id: 'scan_881', fileName: 'board_meeting_audio.wav', type: 'audio', result: 'authentic', confidence: 12.4, date: '5 hours ago', thumbnail: 'audio' },
  { id: 'scan_880', fileName: 'invoice_stamped_2025.pdf', type: 'image', result: 'uncertain', confidence: 55.8, date: '1 day ago', thumbnail: 'image' },
  { id: 'scan_879', fileName: 'press_release_photo.jpg', type: 'image', result: 'authentic', confidence: 8.1, date: '2 days ago', thumbnail: 'image' },
  { id: 'scan_878', fileName: 'suspect_call_rec.mp3', type: 'audio', result: 'deepfake', confidence: 89.9, date: '3 days ago', thumbnail: 'audio' }
];

export const MOCK_STATS = {
  totalScans: 142,
  deepfakesDetected: 38,
  authenticMedia: 100,
  avgConfidence: 86.5
};

export const MOCK_THREATS = [
  { id: 't1', category: 'Financial Fraud', severity: 'critical', headline: 'AI Voice Cloning used to bypass bank authentication protocols in EU', source: 'CyberIntel', date: 'Oct 24, 2025' },
  { id: 't2', category: 'Misinformation', severity: 'high', headline: 'Generated images of fabricated protests spreading on social hubs', source: 'Global Security', date: 'Oct 23, 2025' },
  { id: 't3', category: 'Identity Theft', severity: 'medium', headline: 'Face-swapping apps targeted for mass identity generation', source: 'ThreatPost', date: 'Oct 22, 2025' }
];

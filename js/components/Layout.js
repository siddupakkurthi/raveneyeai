export const renderLayout = (content) => {
    return `
      <style>
        .sidebar {
          position: fixed;
          top: 0; left: 0; bottom: 0;
          width: 240px;
          background-color: var(--bg-surface);
          border-right: 1px solid var(--border-dim);
          display: none;
          flex-direction: column;
          z-index: 50;
        }
        .bottom-nav {
          position: fixed;
          bottom: 0; left: 0; right: 0;
          height: 80px;
          background-color: var(--bg-elevated);
          border-top: 1px solid var(--border-dim);
          display: flex;
          justify-content: space-around;
          align-items: center;
          z-index: 50;
        }
        @media (min-width: 768px) {
          .bottom-nav { display: none; }
          .sidebar { display: flex; width: 64px; }
        }
        @media (min-width: 1024px) {
          .sidebar { width: 240px; }
        }
        .nav-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 16px;
          color: var(--text-muted);
          transition: all 0.2s;
        }
        .nav-item:hover, .nav-item.active {
          color: var(--accent-cyan);
          background-color: var(--bg-elevated);
        }
      </style>
      
      <nav class="sidebar">
        <div style="padding: 24px; font-weight: 700; color: var(--accent-cyan); display: flex; gap:12px; align-items: center;">
          <i data-lucide="eye"></i> <span class="hide-md">RAVENEYE</span>
        </div>
        <div style="flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 0 12px;">
          <a href="#/dashboard" class="nav-item"><i data-lucide="layout-dashboard"></i> <span class="hide-md">Dashboard</span></a>
          <a href="#/detect" class="nav-item"><i data-lucide="scan-face"></i> <span class="hide-md">Detect</span></a>
          <a href="#/history" class="nav-item"><i data-lucide="history"></i> <span class="hide-md">History</span></a>
          <a href="#/threats" class="nav-item"><i data-lucide="shield-alert"></i> <span class="hide-md">Threats</span></a>
          <a href="#/settings" class="nav-item"><i data-lucide="settings"></i> <span class="hide-md">Settings</span></a>
        </div>
      </nav>
      
      <nav class="bottom-nav">
        <a href="#/dashboard" style="color: var(--text-muted); display:flex; flex-direction:column; align-items:center; font-size: 12px;"><i data-lucide="layout-dashboard"></i></a>
        <a href="#/detect" style="color: var(--text-muted); display:flex; flex-direction:column; align-items:center; font-size: 12px;"><i data-lucide="scan-face"></i></a>
        <a href="#/history" style="color: var(--text-muted); display:flex; flex-direction:column; align-items:center; font-size: 12px;"><i data-lucide="history"></i></a>
        <a href="#/threats" style="color: var(--text-muted); display:flex; flex-direction:column; align-items:center; font-size: 12px;"><i data-lucide="shield-alert"></i></a>
      </nav>

      <main class="main-content">
        ${content}
      </main>
    `;
};

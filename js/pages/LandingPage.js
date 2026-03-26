export const renderLandingPage = async () => {
    return `
        <div style="min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px;">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 24px;">
                <i data-lucide="eye" style="width: 48px; height: 48px; color: var(--accent-cyan)"></i>
                <h1 style="color: var(--accent-cyan); font-family: var(--font-heading); margin: 0;">RAVENEYE AI</h1>
            </div>
            <h2>Expose What Eyes Can't See.</h2>
            <p style="color: var(--text-muted); max-width: 600px; margin: 24px 0;">
                RAVENEYE AI uses deep learning and frequency analysis to detect manipulated images, videos, and audio — in seconds.
            </p>
            <div class="flex gap-4">
                <a href="#/login" class="btn btn-ghost">Log In</a>
                <a href="#/detect" class="btn btn-primary">Start Scanning</a>
            </div>
        </div>
    `;
};

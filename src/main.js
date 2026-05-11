/**
 * oVRcome doxy.me Extension
 * 
 * This extension embeds the oVRcome VR Exposure Therapy clinician portal
 * into the doxy.me provider session using the doxy.me Embed SDK.
 * 
 * Portal URL: https://www.ovrcome.io/for-clinicians?utm_source=Doxyme
 */

import { embedDoxyMe } from 'doxy.me';

const OVRCOME_PORTAL_URL = 'https://www.ovrcome.io/for-clinicians?utm_source=Doxyme';

// Track embed instance
let embedInstance = null;

/**
 * Launch the oVRcome Clinician Portal.
 * 
 * Attempts to embed the portal as an iframe. If X-Frame-Options blocks it,
 * falls back to opening in a new tab.
 */
window.launchPortal = function launchPortal() {
  const overlay = document.getElementById('embed-overlay');
  const container = document.getElementById('embed-container');

  // Clear any previous state
  container.innerHTML = '';
  if (embedInstance) {
    try { embedInstance.destroy(); } catch (_) {}
    embedInstance = null;
  }

  overlay.classList.add('active');

  // Try to embed via doxy.me SDK
  try {
    embedInstance = embedDoxyMe(container, {
      url: OVRCOME_PORTAL_URL,
      width: '100%',
      height: '100%',
      allow: 'camera; microphone; fullscreen',
      style: { border: 'none', flex: '1' },
      trackingParams: {
        utm_source: 'doxyme',
        utm_medium: 'extension',
      },
      onLoad: () => {
        console.log('[oVRcome] Portal iframe loaded');
      },
      onError: (err) => {
        console.warn('[oVRcome] Iframe load error — falling back to link', err);
        showFallback(container);
      },
    });

    // If we got an iframe, style it
    if (embedInstance && embedInstance.iframe) {
      embedInstance.iframe.style.flex = '1';
      embedInstance.iframe.style.height = '100%';
      container.style.display = 'flex';
      container.style.flexDirection = 'column';
      container.style.flex = '1';

      // Detect X-Frame-Options blocking via load + blank contentWindow
      embedInstance.iframe.addEventListener('load', () => {
        try {
          // If the doc is accessible, it loaded ok; otherwise cross-origin
          const doc = embedInstance.iframe.contentDocument;
          if (!doc || doc.body.innerHTML === '') {
            showFallback(container);
          }
        } catch (_) {
          // Cross-origin means it loaded (normal case)
          console.log('[oVRcome] Portal loaded in iframe (cross-origin, expected)');
        }
      });
    }
  } catch (err) {
    console.error('[oVRcome] embedDoxyMe failed:', err);
    showFallback(container);
  }
};

/**
 * Show fallback content if iframe is blocked.
 * Opens in new tab and shows a friendly message.
 */
function showFallback(container) {
  container.innerHTML = `
    <div class="embed-blocked">
      <div class="embed-blocked-icon">🥽</div>
      <h3>Opening oVRcome Portal</h3>
      <p>
        The oVRcome Clinician Portal is opening in a new tab. 
        Manage your clients, build exposure hierarchies, and monitor progress.
      </p>
      <a href="${OVRCOME_PORTAL_URL}" target="_blank" rel="noopener"
         class="btn btn-primary" style="display:inline-flex;gap:7px;align-items:center">
        🚀 Open Portal in New Tab
      </a>
      <p style="font-size:11px;margin-top:8px;">
        <a href="${OVRCOME_PORTAL_URL}" target="_blank" rel="noopener" 
           style="color:var(--ovrcome-muted);text-decoration:underline">
          ${OVRCOME_PORTAL_URL}
        </a>
      </p>
    </div>
  `;
  // Auto-open in new tab
  window.open(OVRCOME_PORTAL_URL, '_blank', 'noopener,noreferrer');
}

/**
 * Close the embed overlay.
 */
window.closePortal = function closePortal() {
  const overlay = document.getElementById('embed-overlay');
  overlay.classList.remove('active');
  if (embedInstance) {
    try { embedInstance.destroy(); } catch (_) {}
    embedInstance = null;
  }
  document.getElementById('embed-container').innerHTML = '';
};

// Handle escape key to close
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') window.closePortal();
});

console.log('[oVRcome doxy.me Extension] Loaded · doxy.me SDK v' +
  (typeof __DOXY_SDK_VERSION__ !== 'undefined' ? __DOXY_SDK_VERSION__ : 'unknown'));

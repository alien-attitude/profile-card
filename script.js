/**
 * Epoch time ticker
 * Updates every 500ms. aria-live="polite" on the <time> element
 * ensures screen readers are notified of changes without interrupting.
 * The update interval is kept at 500ms for reasonable accuracy
 * without flooding assistive technology.
 */
const epochEl = document.getElementById('epochTime');

function updateTime() {
    const ms = Date.now();
    epochEl.textContent = ms;
    epochEl.setAttribute('datetime', new Date(ms).toISOString());
}

// Set immediately on load so test runners capture a value at render
updateTime();

// Then tick every 500ms
setInterval(updateTime, 500);
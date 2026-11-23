// ============================================================
// Smart Campus Connect — Reusable Toast Notification Component
// ============================================================

const DURATION = 4000;

export const Toast = {
  container: null,

  _ensureContainer() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.setAttribute('aria-live', 'polite');
    this.container.setAttribute('aria-atomic', 'false');
    this.container.setAttribute('role', 'region');
    this.container.setAttribute('aria-label', 'Notifications');
    document.body.appendChild(this.container);
  },

  show(message, type = 'info') {
    this._ensureContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');

    // Icon per type
    const icons = {
      success: '✓',
      error:   '✕',
      warning: '⚠',
      info:    'ℹ',
    };

    toast.innerHTML = `
      <span class="toast__message">${icons[type] || ''} ${message}</span>
      <button class="toast__close" aria-label="Dismiss notification" type="button">×</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () =>
      this._dismiss(toast));

    this.container.appendChild(toast);

    // Force reflow so transition triggers
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('toast--visible'));
    });

    setTimeout(() => this._dismiss(toast), DURATION);
    return toast;
  },

  success(msg) { return this.show(msg, 'success'); },
  error(msg)   { return this.show(msg, 'error'); },
  warning(msg) { return this.show(msg, 'warning'); },
  info(msg)    { return this.show(msg, 'info'); },

  _dismiss(toast) {
    if (!toast.isConnected) return;
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => {
      if (toast.isConnected) toast.remove();
    }, { once: true });
  },
};

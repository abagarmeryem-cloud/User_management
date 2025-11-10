export class Toast {
  static success(message) {
    this.#show(message, 'success');
  }

  static error(message) {
    this.#show(message, 'error');
  }

  static info(message) {
    this.#show(message, 'info');
  }

  static #show(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}
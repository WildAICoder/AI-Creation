export interface HUDCallbacks {
  onBusAction: () => void;
}

export class OverlayHUD {
  private container: HTMLDivElement;
  private busBtn: HTMLButtonElement;

  constructor(callbacks: HUDCallbacks) {
    this.container = document.createElement('div');
    this.container.id = 'totoro-hud';
    this.container.style.cssText = `
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: flex-end;
      padding: 18px 22px;
    `;

    // 右下角极简独立「进站」胶囊按钮
    this.busBtn = document.createElement('button');
    this.busBtn.type = 'button';
    this.busBtn.textContent = '进站';
    this.busBtn.style.cssText = `
      appearance: none;
      pointer-events: auto;
      border: 1px solid rgba(255, 198, 98, 0.55);
      background: rgba(58, 78, 48, 0.84);
      backdrop-filter: blur(12px);
      color: #fff6d8;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.06em;
      padding: 8px 20px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
      transition: background 0.18s ease, border-color 0.18s ease, opacity 0.18s ease, transform 0.15s ease;
    `;
    this.busBtn.onmouseenter = () => {
      if (this.busBtn.disabled) return;
      this.busBtn.style.background = 'rgba(84, 110, 64, 0.94)';
      this.busBtn.style.borderColor = 'rgba(255, 206, 112, 0.78)';
    };
    this.busBtn.onmouseleave = () => {
      this.busBtn.style.background = 'rgba(58, 78, 48, 0.84)';
      this.busBtn.style.borderColor = 'rgba(255, 198, 98, 0.55)';
    };
    this.busBtn.onclick = () => callbacks.onBusAction();

    this.container.appendChild(this.busBtn);
    document.body.appendChild(this.container);
  }

  public setBusButtonState(label: string, disabled: boolean) {
    this.busBtn.textContent = label;
    this.busBtn.disabled = disabled;
    this.busBtn.style.opacity = disabled ? '0.72' : '1.0';
    this.busBtn.style.cursor = disabled ? 'default' : 'pointer';
  }

  public setVisible(show: boolean) {
    this.container.style.display = show ? 'flex' : 'none';
  }
}

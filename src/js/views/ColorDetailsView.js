export default class ColorDetailsView {
  constructor(container) {
    this.container = container;
    this.colors = [];
    this.selectedIndex = 0;

    // Select a color
    this.container.addEventListener('click', (event) => {
        const swatch = event.target.closest('.detail-swatch');

        if (!swatch) {
        return;
        }

        this.selectedIndex = Number(swatch.dataset.index);
        this.render();

        this.container
        .querySelector('.detail-swatch.selected')
        .focus();
    });
  }

  // Receive color information
  setPalette(colors) {
    this.colors = colors;
    this.selectedIndex = 0;
    this.render();
  }

  // Display selected color
  render() {
    const color = this.colors[this.selectedIndex];

    if (!color) {
      this.container.innerHTML = '';
      return;
    }

    this.container.innerHTML = `
      <p>Select a color to explore its details.</p>

      <div class="color-details-selector">
        ${this.colors.map((item, index) => `
          <button
            type="button"
            class="detail-swatch ${index === this.selectedIndex ? 'selected' : ''}"
            style="background-color: ${item.hex}"
            data-index="${index}"
            aria-label="View ${item.name}"
            aria-pressed="${index === this.selectedIndex}"
          ></button>
        `).join('')}
      </div>

      <div class="color-profile"
        style="background-color: ${color.hex}; color: ${color.contrast}">
        <h3>${color.name}</h3>
        <div class="color-detail-header">
            <p>${color.hex}</p>
            <button
                type="button"
                class="copy-detail-btn"
                data-value="${color.hex}"
                aria-label="Copy HEX"
            >Copy</button>
        </div>
      </div>

      <div class="color-details-grid">
        ${this.renderDetail('RGB', color.rgb)}
        ${this.renderDetail('HSL', color.hsl)}
        ${this.renderDetail('HSV', color.hsv)}
        ${this.renderDetail('CMYK', color.cmyk)}
        ${this.renderDetail('XYZ', color.xyz)}
        ${this.renderDetail('Contrast', color.contrast)}
      </div>
    `;
    // Copy color values
    this.container.addEventListener('click', async (event) => {
    const button = event.target.closest('.copy-detail-btn');

    if (!button) {
        return;
    }

    try {
        await navigator.clipboard.writeText(button.dataset.value);

        button.textContent = 'Copied!';

        setTimeout(() => {
        button.textContent = 'Copy';
        }, 1500);
    } catch {
        button.textContent = 'Try again';
    }
    });
  }

    // Create information cards
    renderDetail(label, value) {
        return `
            <div class="color-detail-card">
            <div class="color-detail-header">
                <h4>${label}</h4>
                <button
                type="button"
                class="copy-detail-btn"
                data-value="${value}"
                aria-label="Copy ${label}"
                >Copy</button>
            </div>
            <p>${value}</p>
            </div>
        `;
    }
}
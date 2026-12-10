import ColorContrast from '../model/ColorContrast.js';

export default class ContrastView {
  constructor(container) {
    this.container = container;
    this.colors = [];
    this.textColor = '';
    this.backgroundColor = '';

    this.container.addEventListener('click', (event) => {
      const button = event.target.closest('.contrast-swatch');

      if (!button) return;

      if (button.dataset.type === 'text') {
        this.textColor = button.dataset.color;
      } else {
        this.backgroundColor = button.dataset.color;
      }

      this.render();

      this.container
        .querySelector(
          `[data-type="${button.dataset.type}"][data-color="${button.dataset.color}"]`
        )
        ?.focus();
    });
  }

  setPalette(colors) {
    this.colors = [...new Set([
        ...colors.map((color) => color.toUpperCase()),
        '#FFFFFF',
        '#000000',
    ])];

    this.textColor = '#FFFFFF';
    this.backgroundColor = '#000000';

    this.render();
  }

  renderSwatches(type, selectedColor) {
    return this.colors.map((color) => `
      <button
        type="button"
        class="contrast-swatch"
        style="background-color: ${color}"
        data-color="${color}"
        data-type="${type}"
        aria-label="Select ${color} as ${type} color"
        aria-pressed="${color === selectedColor}"
        title="${color}"
      >
        ${color === selectedColor ? '✓' : ''}
      </button>
    `).join('');
  }

  renderResult(label, passed) {
    return `
      <div class="contrast-result">
        <span>${label}</span>
        <span class="${passed ? 'contrast-pass' : 'contrast-fail'}">
          ${passed ? '✓ Pass' : '✗ Fail'}
        </span>
      </div>
    `;
  }

  // Render view
  render() {
    const ratio = ColorContrast.getContrastRatio(
      this.textColor,
      this.backgroundColor
    );

    const results = ColorContrast.checkWCAG(ratio);

    this.container.innerHTML = `

      <div class="contrast-controls">
        <div class="contrast-color-group">
          <h3>Text color</h3>

          <div class="contrast-swatches">
            ${this.renderSwatches('text', this.textColor)}
          </div>

          <p>${this.textColor}</p>
        </div>

        <div class="contrast-color-group">
          <h3>Background color</h3>

          <div class="contrast-swatches">
            ${this.renderSwatches('background', this.backgroundColor)}
          </div>

          <p>${this.backgroundColor}</p>
        </div>
      </div>

      <div
        class="contrast-preview"
        style="
          color: ${this.textColor};
          background-color: ${this.backgroundColor};
        "
      >
        <span>Aa</span>
        <p>Good design starts with color.</p>
      </div>

      <div class="contrast-ratio">
        <p>CONTRAST RATIO</p>
        <strong>${ratio.toFixed(2)} : 1</strong>
      </div>

      <div class="contrast-results">
        ${this.renderResult('WCAG AA — Normal text', results.aaNormal)}
        ${this.renderResult('WCAG AA — Large text', results.aaLarge)}
        ${this.renderResult('WCAG AAA — Normal text', results.aaaNormal)}
        ${this.renderResult('WCAG AAA — Large text', results.aaaLarge)}
      </div>
    `;
  }
}
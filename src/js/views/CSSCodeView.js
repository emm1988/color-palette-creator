export default class CSSCodeView {
  constructor(container) {
    this.container = container;
    this.colors = [];

    this.container.addEventListener('click', async (event) => {
      const button = event.target.closest('.copy-css-btn');

      if (!button) return;

      try {
        await navigator.clipboard.writeText(this.generateCSS());

        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Unable to copy';
      }
    });
  }

  // Update the palete
  setPalette(colors) {
    this.colors = [...colors];

    this.render();
  }

  // Generate CSS 
  generateCSS() {
    const variables = this.colors.map(
      (color, index) => `  --color-${index + 1}: ${color};`
    );

    return `:root {\n${variables.join('\n')}\n}`;
  }

  // Render CSS
  render() {
    this.container.innerHTML = `
      <div class="css-code-box">

        <div class="css-code-header">
          <span>CSS Variables</span>

          <button type="button" class="copy-css-btn">
            Copy CSS
          </button>
        </div>

        <div class="css-code-content">
          <div class="css-bracket">:root {</div>

          ${this.colors.map((color, index) => `
            <div class="css-code-line">
              <span
                class="css-color-swatch"
                style="background-color: ${color}"
              ></span>

              <span class="css-variable">
                --color-${index + 1}:
              </span>

              <span class="css-value">${color};</span>
            </div>
          `).join('')}

          <div class="css-bracket">}</div>
        </div>

      </div>
    `;
  }
}
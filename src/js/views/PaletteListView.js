export default class PaletteListView {
  constructor(container) {
    this.container = container;
  }

  render(palettes) {
    this.container.innerHTML = palettes
      .map((palette) => `
        <article class="palette-card">
          <div class="palette-colors">
            ${palette.colors
              .map((color) => `
                <span
                  style="background-color: ${color}"
                  title="${color}"
                ></span>
              `)
              .join('')}
          </div>

          <h3>${palette.name}</h3>
          <p>By ${palette.author}</p>
          <button
            class="favorite-btn"
            data-id="${palette.id}"
            aria-label="Add ${palette.name} to favorites"
          >
            ♡
          </button>
          ${palette.author === 'You' ? `
            <button
              class="delete-palette-btn"
              data-id="${palette.id}"
              aria-label="Delete ${palette.name}"
            >
              Delete
            </button>
          ` : ''}
        </article>
      `)
      .join('');
  }
}
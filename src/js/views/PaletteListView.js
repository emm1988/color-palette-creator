export default class PaletteListView {
  constructor(container) {
    this.container = container;
  }

  render(palettes, favoriteIds = new Set()) {
    this.container.innerHTML = palettes.map((palette) => {
      const isFavorite = favoriteIds.has(palette.id);

      return `
        <article class="palette-card">

          <div class="palette-colors">
            ${palette.colors.map((color) => `
              <span
                style="background-color: ${color}"
                title="${color}"
              ></span>
            `).join('')}
          </div>

          <div class="palette-card-header">
            <h3>${palette.name}</h3>

            <button
              type="button"
              class="favorite-btn ${isFavorite ? 'is-favorite' : ''}"
              data-id="${palette.id}"
              aria-label="${isFavorite ? 'Remove from' : 'Add to'} favorites: ${palette.name}"
              aria-pressed="${isFavorite}"
              title="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="${isFavorite ? 'currentColor' : 'none'}"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <div class="palette-card-footer">
            <p>By ${palette.author}</p>

            ${palette.author === 'You' ? `
              <button
                type="button"
                class="delete-palette-btn"
                data-id="${palette.id}"
                aria-label="Delete ${palette.name}"
                title="Delete palette"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18"/>
                  <path d="M19 6v14H5V6"/>
                  <path d="M9 6V3h6v3"/>
                  <path d="M10 10v6"/>
                  <path d="M14 10v6"/>
                </svg>
              </button>
            ` : ''}
          </div>
            ${palette.tags.length > 0 ? `
            <div class="palette-tags">
              ${palette.tags.map((tag) => `
                <button
                  type="button"
                  class="palette-tag"
                  data-tag="${tag}"
                >
                  #${tag}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }
}


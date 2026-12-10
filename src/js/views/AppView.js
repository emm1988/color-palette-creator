// Render the application interface
export default function renderApp() {
  document.querySelector('#app').innerHTML = `

        <header class="site-header">
        <a href="/" class="logo">
            <img src="/logo.svg" alt="" class="logo-icon">
            <span>PRISMA</span>
        </a>
        </header>

        <main>
        <section class="hero">
            <div class="hero-content">
            <h1>CREATE & EXPLORE<br>COLOR PALETTES</h1>
            <p>
                Generate harmonious color combinations with our
                interactive color tools.
            </p>
            <div class="generator-controls">
                <label for="generator-type">Generation method:</label>

                <select id="generator-type">
                <option value="harmony">Color Harmony</option>
                <option value="ai">AI Generated</option>
                </select>
            </div>
            <div id="harmony-controls" class="generator-controls">
                <label for="base-color">Base color:</label>

                <input
                type="color"
                id="base-color"
                value="#7057D9"
                >
                <label for="harmony-mode">Color harmony:</label>

                <select id="harmony-mode">
                <option value="analogic">Analogous</option>
                <option value="complement">Complementary</option>
                <option value="triad">Triadic</option>
                <option value="monochrome">Monochromatic</option>
                </select>

                <label for="color-count">Number of colors:</label>

                <select id="color-count">
                <option value="3">3 colors</option>
                <option value="4">4 colors</option>
                <option value="5" selected>5 colors</option>
                </select>
            </div>
            <button id="generate-btn">CREATE NEW PALETTE</button>
            </div>

            <div class="live-preview">
            <h2>LIVE PREVIEW</h2>
            <div id="palette-container"></div>
            <p id="color-codes">Generate a palette to get started.</p>

            <p id="copy-message" role="status">
                Click any color to copy HEX code.
            </p>
            <button id="save-palette-btn">Save Palette</button>
            <p id="palette-message" role="status"></p>
            <details id="contrast-panel" class="contrast-panel" hidden>
                <summary>COLOR CONTRAST CHECKER</summary>

                <section id="contrast-checker" class="contrast-checker">
                </section>
            </details>
            <details id="css-code-panel" class="contrast-panel" hidden>
                <summary>CSS CODE GENERATOR</summary>

                <section id="css-code-generator" class="css-code-generator">
                </section>
            </details>
                    <details id="color-details-panel" class="contrast-panel" hidden>
                <summary>COLOR INFORMATION</summary>
                <section id="color-details" class="color-details"></section>
            </details>
            </div>
        </section>

        <section class="community">
            <div class="search-controls">
            <input
                type="search"
                id="palette-search"
                placeholder="Search palettes or tags..."
            >

            <label for="sort-palettes">SORT BY:</label>
            <select id="sort-palettes">
                <option value="default">Default</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="favorites">Favorites First</option>
                <option value="color-count">Color Count</option>
            </select>
            </div>

            <h2>COMMUNITY EXPLORATION FEED</h2>

            <div class="palette-filters">
            <button
                type="button"
                class="palette-filter-btn active"
                data-filter="all"
                aria-pressed="true"
            >
                All Palettes
            </button>

            <button
                type="button"
                class="palette-filter-btn"
                data-filter="favorites"
                aria-pressed="false"
            >
                Favorites (<span id="favorites-count">0</span>)
            </button>
            </div>

            <div id="community-feed" class="palette-grid"></div>
        </section>
        </main>

        <footer>
        <p>WDD330 - Prisma © 2026</p>
        </footer>
    `;
}
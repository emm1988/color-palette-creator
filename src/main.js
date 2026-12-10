import './style.css';
import Palette from './js/model/Palette.js';
import PaletteListView from './js/views/PaletteListView.js';
import ColorAPI from './js/services/ColorAPI.js';
import Storage from './js/model/Storage.js';
import ColormindAPI from './js/services/ColormindAPI.js';
import ContrastView from './js/views/ContrastView.js';
import CSSCodeView from './js/views/CSSCodeView.js';

// User interface //
document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a href="/" class="logo">
      <img src="/logo.svg" alt="" class="logo-icon">
      <span>PRISMA</span>
    </a>
    <button class="new-palette-btn">+ New Palette</button>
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
      </div>
    </section>

    <section class="community">
      <div class="search-controls">
        <input
          type="search"
          id="palette-search"
          placeholder="Search palettes or tags..."
        >
        <button id="search-btn">SEARCH</button>

        <label for="sort-palettes">SORT BY:</label>
        <select id="sort-palettes">
          <option value="trending">Trending</option>
          <option value="newest">Newest</option>
          <option value="popular">Popular</option>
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

// Sample palettes
const samplePalettes = [
  new Palette(
    'Sunset Dreams',
    ['#FF6B6B', '#FFD93D', '#FF8E72', '#C44569', '#6A0572'],
    'Emmanuel',
    'sunset-dreams'
  ),
  new Palette(
    'Ocean Breeze',
    ['#03045E', '#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8'],
    'Paola',
    'ocean-breeze'
  ),
  new Palette(
    'Forest Mood',
    ['#283618', '#606C38', '#FEFAE0', '#DDA15E', '#BC6C25'],
    'John',
    'forest-mood'
  ),
];

// Local storage
const communityFeed = document.querySelector('#community-feed');
const paletteListView = new PaletteListView(communityFeed);
const storage = new Storage();
const savedPalettes = storage.getPalettes();
const favoriteIds = new Set(storage.getFavorites());

// Favorites filter
const filterButtons = document.querySelectorAll('.palette-filter-btn');
const favoritesCount = document.querySelector('#favorites-count');

let currentFilter = 'all';

// Render the filter
function renderCommunityFeed() {
  const allPalettes = [...samplePalettes, ...savedPalettes];

  const favoritePalettes = allPalettes.filter(
    (palette) => favoriteIds.has(palette.id)
  );

  favoritesCount.textContent = favoritePalettes.length;

  const visiblePalettes = currentFilter === 'favorites'
    ? favoritePalettes
    : allPalettes;

  paletteListView.render(visiblePalettes, favoriteIds);

  if (currentFilter === 'favorites' && visiblePalettes.length === 0) {
    communityFeed.innerHTML = `
      <div class="empty-favorites">
        <span aria-hidden="true">♡</span>
        <h3>No favorites yet</h3>
        <p>Explore palettes and save the ones you prefer :)</p>
      </div>
    `;
  }
}

renderCommunityFeed();

// Two filters
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;

      filterButton.classList.toggle('active', isActive);
      filterButton.setAttribute('aria-pressed', isActive);
    });

    renderCommunityFeed();
  });
});


const colorAPI = new ColorAPI();
const colormindAPI = new ColormindAPI();
const generatorType = document.querySelector('#generator-type');

// Color picker, harmony and color count
const harmonyControls = document.querySelector('#harmony-controls');
const baseColor = document.querySelector('#base-color');
const harmonyMode = document.querySelector('#harmony-mode');
const colorCount = document.querySelector('#color-count');

function updateGeneratorControls() {
  const isAI = generatorType.value === 'ai';

  harmonyControls.hidden = isAI;
}

generatorType.addEventListener('change', updateGeneratorControls);

updateGeneratorControls();

const generateBtn = document.querySelector('#generate-btn');
const paletteContainer = document.querySelector('#palette-container');
const colorCodes = document.querySelector('#color-codes');
const copyMessage = document.querySelector('#copy-message');
const contrastContainer = document.querySelector('#contrast-checker');
const contrastPanel = document.querySelector('#contrast-panel');
const contrastView = new ContrastView(contrastContainer);
const cssCodePanel = document.querySelector('#css-code-panel');
const cssCodeContainer = document.querySelector('#css-code-generator');
const cssCodeView = new CSSCodeView(cssCodeContainer);
let currentPaletteColors = [];

// Random palette generator
generateBtn.addEventListener('click', async () => {
  try {
    const colors = generatorType.value === 'ai'
      ? await colormindAPI.generatePalette()
      : await colorAPI.getColorScheme(
          baseColor.value,
          harmonyMode.value,
          Number(colorCount.value)
        );
    currentPaletteColors = colors;


    paletteContainer.innerHTML = colors
      .map((color) => `
        <button
          type="button"
          class="color-swatch"
          style="background-color: ${color}"
          data-color="${color}"
          title="Copy ${color}"
          aria-label="Copy color ${color}"
        ></button>
      `)
      .join('');

    colorCodes.textContent = colors.join(' · ');
    copyMessage.textContent = 'Click any color to copy HEX code.';
    // Color contrast checker
    contrastView.setPalette(colors);
    contrastPanel.hidden = false;
    // CSS code generator
    cssCodeView.setPalette(colors);
    cssCodePanel.hidden = false;
  } catch {
    alert('Unable to generate a palette. Please try again.');
  }
});

// Save palettes
const savePaletteBtn = document.querySelector('#save-palette-btn');

savePaletteBtn.addEventListener('click', () => {
  if (currentPaletteColors.length === 0) {
    alert('Please generate a palette first.');
    return;
  }

  let paletteNumber = 1;

  while (savedPalettes.some(
    (palette) => palette.name === `My Palette ${paletteNumber}`
  )) {
    paletteNumber++;
  }

  const savedPalette = new Palette(
    `My Palette ${paletteNumber}`,
    [...currentPaletteColors],
    'You'
  );

  savedPalettes.push(savedPalette);
  storage.savePalettes(savedPalettes);
  renderCommunityFeed();

  alert('Your palette has been saved!');
});

// Delete saved palettes
communityFeed.addEventListener('click', (event) => {
  const deleteBtn = event.target.closest('.delete-palette-btn');

  if (!deleteBtn) return;

  const paletteId = deleteBtn.dataset.id;

  const index = savedPalettes.findIndex(
    (palette) => palette.id === paletteId
  );

  if (index === -1) return;

  const confirmed = confirm('Do you want to delete this palette?');

  if (!confirmed) return;

  savedPalettes.splice(index, 1);
  favoriteIds.delete(paletteId);
  storage.saveFavorites([...favoriteIds]);

  storage.savePalettes(savedPalettes);

  renderCommunityFeed();
});

// Copy functionality //
paletteContainer.addEventListener('click', async (event) => {
  const swatch = event.target.closest('.color-swatch');

  if (!swatch) return;

  const color = swatch.dataset.color;

  try {
    await navigator.clipboard.writeText(color);

    copyMessage.textContent = `${color} copied to clipboard!`;
  } catch {
    copyMessage.textContent = 'Unable to copy color. Please try again.';
  }
});

// Save and delete favorites
communityFeed.addEventListener('click', (event) => {
  const favoriteBtn = event.target.closest('.favorite-btn');

  if (!favoriteBtn) return;

  const paletteId = favoriteBtn.dataset.id;

  if (favoriteIds.has(paletteId)) {
    favoriteIds.delete(paletteId);
  } else {
    favoriteIds.add(paletteId);
  }

  storage.saveFavorites([...favoriteIds]);

  renderCommunityFeed();

  communityFeed
    .querySelector(`.favorite-btn[data-id="${paletteId}"]`)
    ?.focus();
});






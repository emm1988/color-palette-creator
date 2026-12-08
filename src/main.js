import './style.css';
import Palette from './js/model/Palette.js';
import PaletteListView from './js/views/PaletteListView.js';
import ColorAPI from './js/services/ColorAPI.js';
import Storage from './js/model/Storage.js';
import ColormindAPI from './js/services/ColormindAPI.js';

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
        <p id="color-codes">#FAD0D0 · #FFDDAA · #FFFFAA</p>
        <button id="save-palette-btn">Save Palette</button>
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

      <div id="community-feed" class="palette-grid">
        <!-- Palette cards will be generated here -->
      </div>
    </section>
  </main>

  <footer>
    <p>WDD330 - Prisma © 2026</p>
  </footer>
`;
const samplePalettes = [
  new Palette('Sunset Dreams', [
    '#FF6B6B',
    '#FFD93D',
    '#FF8E72',
    '#C44569',
    '#6A0572',
  ], 'Emmanuel'),

  new Palette('Ocean Breeze', [
    '#03045E',
    '#0077B6',
    '#00B4D8',
    '#90E0EF',
    '#CAF0F8',
  ], 'Paola'),

  new Palette('Forest Mood', [
    '#283618',
    '#606C38',
    '#FEFAE0',
    '#DDA15E',
    '#BC6C25',
  ], 'John'),
];

const communityFeed = document.querySelector('#community-feed');
const paletteListView = new PaletteListView(communityFeed);
const storage = new Storage();
const savedPalettes = storage.getPalettes();

paletteListView.render([...samplePalettes, ...savedPalettes]);


const colorAPI = new ColorAPI();
const colormindAPI = new ColormindAPI();
const generatorType = document.querySelector('#generator-type');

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
let currentPaletteColors = [];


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
        <span style="background-color: ${color}"></span>
      `)
      .join('');

    colorCodes.textContent = colors.join(' · ');
  } catch {
    alert('Unable to generate a palette. Please try again.');
  }
});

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
  paletteListView.render([...samplePalettes, ...savedPalettes]);

  alert('Your palette has been saved!');
});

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

  storage.savePalettes(savedPalettes);

  paletteListView.render([...samplePalettes, ...savedPalettes]);
});
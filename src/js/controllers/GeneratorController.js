import Palette from '../model/Palette.js';
import ColorAPI from '../services/ColorAPI.js';
import ColormindAPI from '../services/ColormindAPI.js';
import ContrastView from '../views/ContrastView.js';
import CSSCodeView from '../views/CSSCodeView.js';
import ColorDetailsView from '../views/ColorDetailsView.js';

// Manage palette generation
export default function initGenerator(storage, savedPalettes, renderCommunityFeed) {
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

    // Restore generator preferences
    const preferences = storage.getPreferences();

    if (preferences) {
    generatorType.value = preferences.generationMethod;
    baseColor.value = preferences.baseColor;
    harmonyMode.value = preferences.harmony;
    colorCount.value = preferences.colorCount;
    }

    updateGeneratorControls();

    // Save generator preferences
    function saveGeneratorPreferences() {
    storage.savePreferences({
        generationMethod: generatorType.value,
        baseColor: baseColor.value,
        harmony: harmonyMode.value,
        colorCount: colorCount.value
    });
    }

    // Save preferences when controls change
    generatorType.addEventListener('change', saveGeneratorPreferences);
    baseColor.addEventListener('change', saveGeneratorPreferences);
    harmonyMode.addEventListener('change', saveGeneratorPreferences);
    colorCount.addEventListener('change', saveGeneratorPreferences);

    const generateBtn = document.querySelector('#generate-btn');
    const paletteContainer = document.querySelector('#palette-container');
    const colorCodes = document.querySelector('#color-codes');
    const copyMessage = document.querySelector('#copy-message');
    const paletteMessage = document.querySelector('#palette-message');
    const contrastContainer = document.querySelector('#contrast-checker');
    const contrastPanel = document.querySelector('#contrast-panel');
    const contrastView = new ContrastView(contrastContainer);
    const cssCodePanel = document.querySelector('#css-code-panel');
    const cssCodeContainer = document.querySelector('#css-code-generator');
    const cssCodeView = new CSSCodeView(cssCodeContainer);
    const colorDetailsPanel = document.querySelector('#color-details-panel');
    const colorDetailsContainer = document.querySelector('#color-details');
    const colorDetailsView = new ColorDetailsView(colorDetailsContainer);
    let currentPaletteColors = [];
    let currentColorDetails = [];
    let currentHarmony = '';
    let currentBaseColor = '';
    let currentGenerationMethod = '';

    // Display current palette
    function renderCurrentPalette() {
    paletteContainer.innerHTML = currentPaletteColors
        .map((color) => `
        <button
            type="button"
            class="color-swatch"
            style="background-color: ${color}"
            data-color="${color}"
            title="Copy ${color}"
            aria-label="Copy color ${color}">
        </button>
        `)
        .join('');

    colorCodes.textContent = currentPaletteColors.join(' · ');
    copyMessage.textContent = 'Click any color to copy HEX code.';

    // Color contrast checker
    contrastView.setPalette(currentPaletteColors);
    contrastPanel.hidden = false;

    // CSS code generator
    cssCodeView.setPalette(currentPaletteColors);
    cssCodePanel.hidden = false;

    // Color information
    colorDetailsView.setPalette(currentColorDetails);
    colorDetailsPanel.hidden = currentColorDetails.length === 0;
    }

    // Restore last generated palette
    const lastPalette = storage.getLastPalette();

    if (lastPalette) {
    currentPaletteColors = lastPalette.colors;
    currentColorDetails = lastPalette.details;
    currentHarmony = lastPalette.harmony;
    currentBaseColor = lastPalette.baseColor;
    currentGenerationMethod = lastPalette.generationMethod;

    renderCurrentPalette();
    }

    // Display status messages
    function showMessage(message, type) {
    paletteMessage.textContent = message;
    paletteMessage.className = type;
    }

    // Random palette generator
    generateBtn.addEventListener('click', async () => {
    // Loading state
    generateBtn.disabled = true;
    generateBtn.textContent = 'GENERATING PALETTE...';
    showMessage('', '');

    try {
        let colors = [];

    // Process color data from both APIs
    if (generatorType.value === 'ai') {
        colors = await colormindAPI.generatePalette();
        currentColorDetails = [];

        // Get color details simultaneously
        const requests = colors.map(async (color) => {
        try {
            return await colorAPI.getColorDetails(color);
        } catch {
            return null;
        }
        });

        const results = await Promise.all(requests);

        currentColorDetails = results.filter((color) => color !== null);
    } else {
        currentColorDetails = await colorAPI.getColorScheme(
        baseColor.value,
        harmonyMode.value,
        Number(colorCount.value)
        );

        colors = currentColorDetails.map((color) => color.hex);
    }
        currentPaletteColors = colors;
        // Store palette generation settings
        currentGenerationMethod = generatorType.value;

        if (generatorType.value === 'ai') {
        currentHarmony = '';
        currentBaseColor = '';
        } else {
        currentHarmony = harmonyMode.value;
        currentBaseColor = baseColor.value;
        }


        renderCurrentPalette(); 

        // Save last generated palette
        storage.saveLastPalette({
        colors: currentPaletteColors,
        details: currentColorDetails,
        harmony: currentHarmony,
        baseColor: currentBaseColor,
        generationMethod: currentGenerationMethod
        });
    } catch {
        showMessage('Unable to generate a palette. Please try again.', 'error');
    } finally {
    // Restore button state
    generateBtn.disabled = false;
    generateBtn.textContent = 'CREATE NEW PALETTE';
    }
    });

    // Generate palette tags
    function generatePaletteTags() {
    const tags = [];

    if (currentGenerationMethod === 'ai') {
        tags.push('ai generated');
    } else {
        const harmonyNames = {
        analogic: 'analogous',
        complement: 'complementary',
        triad: 'triadic',
        monochrome: 'monochromatic'
        };

        tags.push(harmonyNames[currentHarmony]);
        tags.push('harmony');
    }

    tags.push(`${currentPaletteColors.length} colors`);

    return tags;
    }


    // Save palettes
    const savePaletteBtn = document.querySelector('#save-palette-btn');

    savePaletteBtn.addEventListener('click', () => {
    if (currentPaletteColors.length === 0) {
        showMessage('Please generate a palette first.', 'warning');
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
        'You',
        crypto.randomUUID(),
        currentHarmony,
        currentBaseColor,
        generatePaletteTags(),
        new Date().toISOString(),
        currentGenerationMethod
    );

    savedPalettes.push(savedPalette);
    storage.savePalettes(savedPalettes);
    renderCommunityFeed();

    showMessage('Your palette has been saved :)', 'success');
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
}
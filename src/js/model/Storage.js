export default class Storage {
  constructor() {
    this.storageKey = 'palettecraft-saved-palettes';
    this.favoritesKey = 'prisma-favorites';
    this.lastPaletteKey = 'prisma-last-palette';
    this.preferencesKey = 'prisma-generator-preferences';
    this.sortKey = 'prisma-sort-preference';
  }
// save
  savePalettes(palettes) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(palettes)
    );
  }
// Get and update saved palettes
getPalettes() {
  const data = localStorage.getItem(this.storageKey);

  if (!data) {
    return [];
  }

  const palettes = JSON.parse(data);

  palettes.forEach((palette) => {
    palette.colorCount = palette.colors.length;

    if (!palette.harmony) {
      palette.harmony = '';
    }

    if (!palette.baseColor) {
      palette.baseColor = '';
    }

    if (!palette.tags) {
      palette.tags = [];
    }

    if (!palette.createdAt) {
      palette.createdAt = '';
    }

    if (!palette.generationMethod) {
      palette.generationMethod = 'custom';
    }
  });

  this.savePalettes(palettes);

  return palettes;
}
//save
  saveFavorites(favorites) {
    localStorage.setItem(
      this.favoritesKey,
      JSON.stringify(favorites)
    );
  }
//get
  getFavorites() {
    const favorites = localStorage.getItem(this.favoritesKey);

    return favorites ? JSON.parse(favorites) : [];
  }
  // Save last generated palette
  saveLastPalette(palette) {
    localStorage.setItem(
      this.lastPaletteKey,
      JSON.stringify(palette)
    );
  }

  // Get last generated palette
  getLastPalette() {
    const palette = localStorage.getItem(this.lastPaletteKey);

    return palette ? JSON.parse(palette) : null;
  }

  // Save generator preferences
  savePreferences(preferences) {
    localStorage.setItem(
      this.preferencesKey,
      JSON.stringify(preferences)
    );
  }

  // Get generator preferences
  getPreferences() {
    const preferences = localStorage.getItem(this.preferencesKey);

    return preferences ? JSON.parse(preferences) : null;
  }

  // Save sorting preference
  saveSortPreference(sort) {
    localStorage.setItem(this.sortKey, sort);
  }

  // Get sorting preference
  getSortPreference() {
    return localStorage.getItem(this.sortKey);
  }
}
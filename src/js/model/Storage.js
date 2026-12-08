export default class Storage {
  constructor() {
    this.storageKey = 'palettecraft-saved-palettes';
  }

  savePalettes(palettes) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(palettes)
    );
  }

  getPalettes() {
    const palettes = localStorage.getItem(this.storageKey);
    return palettes ? JSON.parse(palettes) : [];
  }
}
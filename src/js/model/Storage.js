export default class Storage {
  constructor() {
    this.storageKey = 'palettecraft-saved-palettes';
    this.favoritesKey = 'prisma-favorites';
  }
// save
  savePalettes(palettes) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(palettes)
    );
  }
//get
  getPalettes() {
    const palettes = localStorage.getItem(this.storageKey);

    return palettes ? JSON.parse(palettes) : [];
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
}
export default class Palette {
  constructor(name, colors, author = 'Color Palette Creator', id = crypto.randomUUID()) {
    this.id = id;
    this.name = name;
    this.colors = colors;
    this.author = author;
    this.isFavorite = false;
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  getColorCount() {
    return this.colors.length;
  }
}


export default class Palette {
  constructor(
    name,
    colors,
    author = 'Color Palette Creator',
    id = crypto.randomUUID(),
    harmony = '',
    baseColor = '',
    tags = [],
    createdAt = new Date().toISOString(),
    generationMethod = 'custom'
  ) {
    this.id = id;
    this.name = name;
    this.colors = colors;
    this.author = author;
    this.colorCount = colors.length;
    this.harmony = harmony;
    this.baseColor = baseColor;
    this.tags = tags;
    this.createdAt = createdAt;
    this.generationMethod = generationMethod;
    this.isFavorite = false;
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  getColorCount() {
    return this.colors.length;
  }
}




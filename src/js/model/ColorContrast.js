export default class ColorContrast {

  // Conversion (HEX color to RGB values)
  static hexToRgb(hex) {
    const cleanHex = hex.replace('#', '');

    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
    };
  }

  // Calculate relative luminance
  static getLuminance(hex) {
    const { r, g, b } = this.hexToRgb(hex);

    const [red, green, blue] = [r, g, b].map((value) => {
      const channel = value / 255;

      return channel <= 0.04045
        ? channel / 12.92
        : Math.pow((channel + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  }

  // Calculate contrast ratio between two colors
  static getContrastRatio(textColor, backgroundColor) {
    const textLuminance = this.getLuminance(textColor);
    const backgroundLuminance = this.getLuminance(backgroundColor);

    const lighter = Math.max(textLuminance, backgroundLuminance);
    const darker = Math.min(textLuminance, backgroundLuminance);

    return (lighter + 0.05) / (darker + 0.05);
  }

  // Evaluate WCAG accessibility requirements
  static checkWCAG(ratio) {
    return {
      aaNormal: ratio >= 4.5,
      aaLarge: ratio >= 3,
      aaaNormal: ratio >= 7,
      aaaLarge: ratio >= 4.5,
    };
  }
}
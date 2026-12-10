const BASE_URL = 'https://www.thecolorapi.com';

export default class ColorAPI {
  async getColorScheme(hex, mode = 'analogic', count = 5) {
    const cleanHex = hex.replace('#', '');

    const url = `${BASE_URL}/scheme?hex=${cleanHex}&mode=${mode}&count=${count}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Unable to fetch color scheme');
    }

    const data = await response.json();

    return data.colors.map((color) => this.formatColor(color));
  }
  // Get information about a single color
  async getColorDetails(hex) {
    const cleanHex = hex.replace('#', '');

    const url = `${BASE_URL}/id?hex=${cleanHex}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Unable to fetch color details');
    }

    const data = await response.json();

    return this.formatColor(data);
  }
  
  // Organize color information
  formatColor(color) {
    return {
      hex: color.hex.value,
      name: color.name.value,
      rgb: color.rgb.value,
      hsl: color.hsl.value,
      hsv: color.hsv.value,
      cmyk: color.cmyk.value,
      xyz: color.XYZ.value,
      contrast: color.contrast.value
    };
  }
}


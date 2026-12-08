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

    return data.colors.map((color) => color.hex.value);
  }
}
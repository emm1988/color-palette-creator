const BASE_URL = 'https://colormind.io/api/';

export default class ColormindAPI {
  async generatePalette() {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify({
        model: 'default',
      }),
    });

    if (!response.ok) {
      throw new Error('Unable to generate Colormind palette');
    }

    const data = await response.json();

    return data.result.map((color) => this.rgbToHex(color));
  }

  rgbToHex(rgb) {
    return '#' + rgb
      .map((value) => value.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  }
}
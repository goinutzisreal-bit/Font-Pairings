import type { FontPairing } from '@shared/schema';

export function generateCSS(pairing: FontPairing): string {
  const css = `/* FontPairer - ${pairing.name} */
@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(pairing.heading.name)}:wght@400;600;700&family=${encodeURIComponent(pairing.subheading.name)}:wght@300;400;600&family=${encodeURIComponent(pairing.body.name)}:wght@300;400;500&display=swap');

/* Heading Font */
.heading-font {
  font-family: '${pairing.heading.name}', ${pairing.heading.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'};
  font-weight: 700;
  line-height: 1.2;
}

/* Subheading Font */
.subheading-font {
  font-family: '${pairing.subheading.name}', ${pairing.subheading.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'};
  font-weight: 600;
  line-height: 1.4;
}

/* Body Font */
.body-font {
  font-family: '${pairing.body.name}', ${pairing.body.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'};
  font-weight: 400;
  line-height: 1.6;
}

/* Usage Examples */
h1 { font-family: '${pairing.heading.name}', ${pairing.heading.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'}; }
h2, h3 { font-family: '${pairing.subheading.name}', ${pairing.subheading.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'}; }
p, body { font-family: '${pairing.body.name}', ${pairing.body.category.toLowerCase() === 'serif' ? 'serif' : 'sans-serif'}; }`;

  return css;
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function downloadFonts(pairing: FontPairing): void {
  const fonts = [pairing.heading, pairing.subheading, pairing.body];
  const uniqueFonts = fonts.filter((font, index, self) => 
    index === self.findIndex(f => f.name === font.name)
  );

  uniqueFonts.forEach(font => {
    const googleFontsUrl = `https://fonts.google.com/specimen/${encodeURIComponent(font.name.replace(/\s+/g, '+'))}`;
    window.open(googleFontsUrl, '_blank');
  });
}

export function downloadSingleFont(fontName: string): void {
  const googleFontsUrl = `https://fonts.google.com/specimen/${encodeURIComponent(fontName.replace(/\s+/g, '+'))}`;
  window.open(googleFontsUrl, '_blank');
}

export function downloadCSS(pairing: FontPairing): void {
  const css = generateCSS(pairing);
  const blob = new Blob([css], { type: 'text/css' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `${pairing.name.toLowerCase().replace(/\s+/g, '-')}-fonts.css`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
const fs = require('fs');
const path = require('path');

const repositoryRoot = path.join(__dirname, '..');
const styleSheet = fs.readFileSync(path.join(repositoryRoot, 'src/App.css'), 'utf8');
const designDocument = fs.readFileSync(path.join(repositoryRoot, 'DESIGN.md'), 'utf8');

const rootBlock = styleSheet.match(/:root\s*\{([^}]*)\}/)[1];
const tokens = Object.fromEntries(
  [...rootBlock.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map(([, name, value]) => [name, value])
);

const channelLuminance = (channel) => {
  const fraction = channel / 255;
  return fraction <= 0.03928 ? fraction / 12.92 : ((fraction + 0.055) / 1.055) ** 2.4;
};

const relativeLuminance = (hex) => {
  const [red, green, blue] = [1, 3, 5].map((offset) => channelLuminance(parseInt(hex.slice(offset, offset + 2), 16)));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastRatio = (foreground, background) => {
  const [lighter, darker] = [relativeLuminance(foreground), relativeLuminance(background)].sort((first, second) => second - first);
  return (lighter + 0.05) / (darker + 0.05);
};

const BODY_TEXT_FLOOR = 4.5;
const textTokens = ['text-primary', 'text-secondary', 'text-muted', 'accent', 'accent-hover'];
const groundTokens = ['bg-primary', 'bg-secondary'];

describe('The AA Floor Rule', () => {
  for (const text of textTokens) {
    for (const ground of groundTokens) {
      test(`--${text} on --${ground} measures at least ${BODY_TEXT_FLOOR} to 1`, () => {
        expect(contrastRatio(tokens[text], tokens[ground])).toBeGreaterThanOrEqual(BODY_TEXT_FLOOR);
      });
    }
  }
});

describe('DESIGN.md states the ratios the tokens produce', () => {
  const tableRows = [...designDocument.matchAll(/^\| `--([a-z-]+)` \| (#[0-9a-fA-F]{6}) \|[^|]*\| ([0-9.]+) to 1/gm)];

  test('the color table lists a ratio for every token but the ground', () => {
    const listed = tableRows.map(([, name]) => name);
    expect(listed.sort()).toEqual(Object.keys(tokens).filter((name) => name !== 'bg-primary').sort());
  });

  for (const [, name, statedValue, statedRatio] of tableRows) {
    test(`--${name} matches its value and ratio in DESIGN.md`, () => {
      expect(tokens[name]).toBe(statedValue);
      expect(contrastRatio(statedValue, tokens['bg-primary']).toFixed(2)).toBe(statedRatio);
    });
  }
});

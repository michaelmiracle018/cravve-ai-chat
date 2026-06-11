const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

const config = getDefaultConfig(__dirname);

// 1. Tell Metro to recognize '.po' and '.pot' translation files
config.resolver.sourceExts.push('po', 'pot');

// 2. Prevent duplicate extensions
config.resolver.sourceExts = [
  ...new Set([
    'native.tsx',
    'native.ts',
    'native.js',
    ...config.resolver.sourceExts,
  ]),
];

// 3. FIXED HOT-RELOADING RULE: Force inline requires off during development
config.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: true,
    inlineRequires: false, // 🟢 MUST BE FALSE FOR HOT RELOADING
  },
});

module.exports = withUniwindConfig(config, {
  cssEntryFile: './global.css',
  dtsFile: './src/uniwind-types.d.ts',
  source: [
    './src/components/**/*.{ts,tsx}',
    './src/screens/**/*.{ts,tsx}',
    './src/App.native.tsx'
  ],
  extraThemes: [
    'lavender-light', 'lavender-dark', 'mint-light', 'mint-dark',
    'sky-light', 'sky-dark', 'amber-light', 'amber-dark', 'coral-light', 'coral-dark'
  ],
});
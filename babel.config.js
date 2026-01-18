module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@': './app',
          '@components': './app/components',
          '@assets': './app/assets',
          '@screens': './app/screens',
          '@utils': './app/utils',
          '@common': './app/common',
        },
        extensions: [
          '.json',
          '.js',
          '.jsx',
          '.ios.js',
          '.native.js',
          '.android.js',
          '.ts',
          '.tsx',
          '.ios.tsx',
          '.native.ts',
          '.android.tsx',
        ],
      },
    ],
  ],
};

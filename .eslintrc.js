module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: [
    'node_modules/',
    'android/',
    'ios/',
    'vendor/',
    'coverage/',
    '*.config.js',
    'metro.config.js',
    'babel.config.js',
    'jest.config.js',
    'react-native.config.js',
  ],
  rules: {
    // Imports: drop unused ones and keep them ordered/grouped consistently.
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    'no-duplicate-imports': 'error',

    // Hooks correctness.
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    // Project style.
    'react/react-in-jsx-scope': 'off',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
  overrides: [
    {
      // Tests and config files can be looser.
      files: ['**/__tests__/**', '**/*.test.{ts,tsx}', '*.config.js', 'jest.setup.js'],
      env: { jest: true },
      rules: {
        'no-console': 'off',
      },
    },
  ],
};

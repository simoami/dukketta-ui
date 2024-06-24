module.exports = {
  parser: '@typescript-eslint/parser',
  settings: {
    react: {
      version: '18.2.0',
    },
    // parserOptions: {
    //   ecmaVersion: 2018,
    //   sourceType: 'module',
    //   ecmaFeatures: {
    //     jsx: true,
    //   },
    // },
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    // 'plugin:jest/recommended',
    // 'standard',
    // 'standard-react',
    // 'prettier/standard',
    'plugin:@typescript-eslint/recommended',
  ],
  plugins: [
    'react',
    // 'jest',
    // 'standard',
    // 'babel',
    'react-hooks',
    '@typescript-eslint',
  ],
  // ...
  env: {
    'jest/globals': true,
    es6: true,
    node: true,
    browser: true,
  },
  globals: {
    describe: true,
    beforeEach: true,
    afterEach: true,
    expect: true,
    it: true,
  },
  rules: {
    // 'comma-dangle': ['error', 'always-multiline'],
    // quotes: ['error', 'single'],
    // 'jsx-quotes': ['error', 'prefer-double'],
    indent: ['error', 2, { SwitchCase: 1, ignoredNodes: ['JSXElement'] }],
    // 'no-useless-concat': 'error',
    // 'space-before-function-paren': [
    //   'error',
    //   { anonymous: 'always', named: 'never', asyncArrow: 'always' },
    // ],
    // 'prefer-template': 'error',
    // 'no-console': [
    //   'warn',
    //   {
    //     allow: ['info', 'table', 'warn', 'error'],
    //   },
    // ],
    // 'jest/no-jest-import': 'off',
    // 'babel/semi': 0,
    // 'react/prop-types': 0,
    // 'import/newline-after-import': ['error', { count: 1 }],
    'import/order': [
      'error',
      {
        'newlines-between': 'never',
      },
    ],
    // 'react/jsx-handler-names': 'off',
    // "react/jsx-handler-names": [
    //   "error",
    //   {
    //     eventHandlerPrefix: "(on|handle)",
    //     eventHandlerPropPrefix: "(on|handler|toggle)",
    //   }
    // ],
    // 'react/jsx-wrap-multilines': [
    //   'error',
    //   {
    //     declaration: 'parens-new-line',
    //     assignment: 'parens-new-line',
    //     return: 'parens-new-line',
    //     arrow: 'parens-new-line',
    //     condition: 'parens-new-line',
    //     logical: 'ignore',
    //     prop: 'ignore',
    //   },
    // ],
    // 'react-hooks/rules-of-hooks': 'error',
    // 'react-hooks/exhaustive-deps': 'warn',
    // 'react/jsx-indent': [2, 2, { indentLogicalExpressions: true }],
    semi: ['error', 'never'],
    '@typescript-eslint/semi': ['error'],
    'no-unexpected-multiline': 'error',
  },
}

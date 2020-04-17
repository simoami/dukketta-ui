module.exports = {
  parser: "babel-eslint",
  settings: {
    react: {
      version: "16.8.6"
    },
    parserOptions: {
      ecmaVersion: 2018,
      sourceType: "module",
      ecmaFeatures: {
        jsx: true
      }
    }
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:jest/recommended",
    "standard",
    "standard-react",
    "prettier/standard"
  ],
  plugins: [
    "react",
    "jest",
    "standard",
    "babel",
    "react-hooks"
  ],
  // ...
  env: {
    "jest/globals": true,
    "es6": true,
    "node": true,
    "browser": true
  },
  globals: {
    "__CONFIG__": true,
    "__DEVELOPMENT__": true,
    "__VERSION__": true,
    "describe": true,
    "beforeEach": true,
    "afterEach": true,
    "expect": true,
    "it": true
  },
  rules: {
    "comma-dangle": [
      "error",
      "always-multiline"
    ],
    "quotes": [
      "error",
      "single"
    ],
    "jsx-quotes": [
      "error",
      "prefer-double"
    ],
    "indent": ["error", 2, { "SwitchCase": 1, "ignoredNodes": ["JSXElement"] }],
    "no-useless-concat": "error",
    "space-before-function-paren": ["error", { "anonymous": "always", "named": "never", "asyncArrow": "always" }],
    "prefer-template": "error",
    "no-console": [
      "warn",
      {
        allow: [
          "info",
          "table",
          "warn",
          "error"
        ]
      }
    ],
    "jest/no-jest-import": "off",
    "babel/semi": 0,
    "react/prop-types": 0,
    "import/newline-after-import": ["error", { "count": 1 }],
    "import/order": ['error', {
      "newlines-between": "never"
    }],
    "react/jsx-handler-names": "off",
    // "react/jsx-handler-names": [
    //   "error",
    //   {
    //     eventHandlerPrefix: "(on|handle)",
    //     eventHandlerPropPrefix: "(on|handler|toggle)",
    //   }
    // ],
    "react/jsx-wrap-multilines": ["error", {
      "declaration": "parens-new-line",
      "assignment": "parens-new-line",
      "return": "parens-new-line",
      "arrow": "parens-new-line",
      "condition": "parens-new-line",
      "logical": "ignore",
      "prop": "ignore"
    }],
    "react-hooks/rules-of-hooks": 'error',
    "react-hooks/exhaustive-deps": 'warn'
  }
}
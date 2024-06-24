import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsConfigPaths from 'vite-tsconfig-paths'
import basicSsl from '@vitejs/plugin-basic-ssl'

// import { EsLinter, linterPlugin } from 'vite-plugin-linter'
// import svgrPlugin from 'vite-plugin-svgr'

const { PORT = 3000 } = process.env

// https://vitejs.dev/config/
export default defineConfig((configEnv) => ({
  // root: 'src',
  build: {
    // Relative to the root
    outDir: 'build',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  define: {
    APP_VERSION: JSON.stringify(process.env.npm_package_version),
  },
  envDir: 'env',
  plugins: [
    // …
    react({
      // Use React plugin in all *.jsx and *.tsx files
      // include: '**/*.{jsx,tsx}',
      // jsxRuntime: 'classic',
      babel: {
        parserOpts: {
          plugins: [
            'decorators-legacy',
            'classProperties',
            // ['@babel/plugin-proposal-decorators', { legacy: true }],
            // ['@babel/plugin-proposal-class-properties', { loose: true }],
          ],
          // babelrc: true,
          // Use babel.config.js files
          // configFile: true,
        },
      },
    }),
    tsConfigPaths(),
    basicSsl(),
    // linterPlugin({
    //   include: ['./src/**/*.{ts,tsx}'],
    //   linters: [new EsLinter({ configEnv })],
    // }),
    // svgrPlugin(),
  ],
  server: {
    port: PORT,
    proxy: {
      '/api': {
        target: `http://127.0.0.1:8080`,
        changeOrigin: true,
        secure: false,
      },
    },
  },
}))

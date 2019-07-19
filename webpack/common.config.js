const path = require('path');
const { LoaderOptionsPlugin, DefinePlugin } = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ManifestPlugin = require('webpack-manifest-plugin');
// const PreloadWebpackPlugin = require('preload-webpack-plugin');
// const SWPrecacheWebpackPlugin = require('sw-precache-webpack-plugin-loader');
const precss = require('precss');
const autoprefixer = require('autoprefixer');
const _ = require('lodash');
// const merge = require('webpack-merge');

const paths = require('./paths');
// const OfflinePlugin = require('offline-plugin');
// const pkg = require('../package.json');

// Webpack uses `publicPath` to determine where the app is being served from.
// In development, we always serve from the root. This makes config easier.
const publicPath = '/';

module.exports = ({ production = false, ssr = false, lite = false } = {}) => {
  const mode = production ? 'production' : 'development';
  process.env.NODE_ENV = mode;

  const envConfig = require(production ? paths.prodConfig : paths.devConfig);
  // process.env.PUBLIC_URL = envConfig.publicUrl;

  const envPluginConfig = {
    __CONFIG__: packinize(envConfig),
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || mode),
    // 'process.env.PUBLIC_URL': JSON.stringify(
    //   process.env.PUBLIC_URL || envConfig.publicUrl
    // ),
    __DEVELOPMENT__: !production
  };

  // output filenames for main and chunks
  const output = {
    path: paths.appBuild,
    publicPath: publicPath, // production ? '' : '/',
    filename: production ? '[name].[chunkhash].js' : '[name].js',
    chunkFilename: production ? '[name].[chunkhash].js' : '[name].js'
  };

  // source map config
  const sourceMap = production ? 'source-map' : 'cheap-module-eval-source-map';

  const resolve = {
    // redirect the request of importing react to react-lite
    alias: lite
      ? {
          react: 'react-lite',
          'react-dom': 'react-lite'
        }
      : {},
    extensions: ['.jsx', '.js', '.json', '.scss'],
    modules: ['node_modules', paths.appSrc]
  };

  const webpackConfig = {
    mode,

    entry: {
      app: [paths.appIndexJs]
      // vendors: (lite ? [] : [paths.stdLibJs]).concat(['react', 'react-dom'])
    },

    output,

    module: {
      noParse: [new RegExp('node_modules/localforage/dist/localforage.js')],
      rules: [
        {
          test: /\.js$/,
          loaders: 'babel-loader',
          exclude: /node_modules/
        },
        {
          test: /\.jpe?g$|\.gif$|\.png$|\.svg$|\.woff$|\.ttf$|\.wav$|\.mp3$/,
          loader: 'file-loader',
          options: {
            name: () => {
              if (production) {
                return 'assets/[name].[sha512:hash:base64:7].[ext]';
              }
              return 'assets/[name].[ext]';
            }
          }
        },
        {
          test: /\.scss$/,
          use: [
            { loader: 'style-loader' },
            {
              loader: 'css-loader',
              options: {
                localIdentName: '[hash:base64:5][path]-[local]'
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                plugins: function() {
                  return [precss, autoprefixer];
                }
              }
            },
            {
              loader: 'sass-loader',
              options: {
                sourceMap: true,
                data: '@import "variables";',
                includePaths: [
                  path.join(__dirname, '..', '/src/containers/App/styles')
                ]
              }
            }
          ]
        }
      ]
    },
    resolve,
    optimization: {
      runtimeChunk: false,
      splitChunks: {
        chunks: 'async',
        minSize: 0,
        minChunks: 2,
        cacheGroups: {
          default: {
            test: /[\\/]node_modules[\\/]/,
            chunks: 'all',
            priority: -20,
            name: 'vendors',
            reuseExistingChunk: true
          },
          vendors: false
        }
      }
    },
    plugins: [
      // ensure that we get a production build of any dependencies
      // this is primarily for React, where this removes 179KB from the bundle
      new DefinePlugin(envPluginConfig),
      new LoaderOptionsPlugin({
        options: {
          context: __dirname,
          postcss: [autoprefixer()]
        }
      }),
      new HtmlWebpackPlugin(
        Object.assign(
          {
            filename: `index.${ssr ? 'ejs' : 'html'}`,
            template: paths.appHtml,
            //favicon: 'src/images/favicon.png',
            markup: `<div id="app">${ssr ? '<%- markup %>' : ''}</div>`,
            inject: false
          },
          production
            ? {
                collapseWhitespace: true,
                keepClosingSlash: true,
                minifyJS: true,
                minifyCSS: true,
                removeComments: true,
                removeEmptyAttributes: true,
                removeRedundantAttributes: true,
                removeScriptTypeAttributes: true,
                removeStyleLinkTypeAttributes: true,
                useShortDoctype: true
              }
            : {}
        )
      ),
      // Create / inline manifest.json into index.html
      // new PreloadWebpackPlugin({
      //   include: ['manifest', 'common', 'vendors']
      // }),
      // new PreloadWebpackPlugin({
      //   rel: 'prefetch',
      //   include: ['projects', 'entity', 'reports', 'login', 'signup']
      // }),

      new CopyWebpackPlugin([
        // {
        //   from: 'src/manifest.json'
        // },
        {
          from: 'src/assets',
          to: 'assets'
        }
      ]),
      new ManifestPlugin({
        fileName: 'asset-manifest.json',
        publicPath: publicPath
      })
      // new SWPrecacheWebpackPlugin({
      //   cacheId: `${pkg.name}-${pkg.version}`,
      //   staticFileGlobs: [
      //     path.join(output.path, '**/*')
      //   ],
      //   runtimeCaching: [{
      //     urlPattern: /https:\/\/.+.firebaseio.com/,
      //     handler: 'networkFirst'
      //   }],
      //   logger: function () {},
      //   filename: 'sw.js',
      //   minify: production
      // })
    ],
    // DEVELOPMENT
    devtool: sourceMap,
    devServer: {
      progress: true,
      contentBase: './public',
      host: '0.0.0.0',
      port: 3000,
      public: '0.0.0.0:0',
      disableHostCheck: true,
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          secure: false
        }
      }
    }
  };

  // PRODUCTION
  // webpack additional build for production ready version
  if (production) {
    webpackConfig.plugins = webpackConfig.plugins.concat([
      new LoaderOptionsPlugin({
        minimize: true,
        debug: false
      })
    ]);
  }

  return webpackConfig;
};

function packinize(obj) {
  _.each(obj, (v, i) => {
    if (_.isString(v)) obj[i] = JSON.stringify(v);
    else if (_.isObject(v) && !_.isFunction(v)) packinize(v);
  });
  return obj;
}

const path = require('path');
const webpack = require('webpack');
const merge = require('webpack-merge');
const autoprefixer = require('autoprefixer');
// const OfflinePlugin = require('offline-plugin');
const _ = require('lodash');
const paths = require('./paths');

const development = require('./dev.config.js');
const production = require('./prod.config.js');

require('babel-polyfill');

const TARGET = process.env.npm_lifecycle_event;

process.env.BABEL_ENV = TARGET;

const configFiles = {
  start: 'config/dev.js',
  build: 'config/prod.js'
};
const envConfig = require(path.join(__dirname, '..', configFiles[TARGET]));

let target = development;
let envPluginConfig = {
  __CONFIG__: packinize(envConfig),
  'process.env': {
    NODE_ENV: '"development"'
  },
  __DEVELOPMENT__: true
};


if (TARGET === 'build') {
  Object.assign(envPluginConfig, {
    'process.env': {
      NODE_ENV: '"production"'
    },
    __DEVELOPMENT__: false
  });
  target = production;
}


const common = {
  entry: [
    'babel-polyfill',
    paths.appSrc
  ],

  output: {
    path: paths.appBuild,
    filename: 'bundle.js',
  },

  resolve: {
    extensions: ['.jsx', '.js', '.json', '.scss'],
    modules: ['node_modules', paths.appSrc]
  },

  module: {
    rules: [{
      test: /\.js$/,
      loaders: ['babel-loader'],
      exclude: /node_modules/,
    },
    {
      test: /\.jpe?g$|\.gif$|\.png$|\.svg$|\.woff$|\.ttf$|\.wav$|\.mp3$/,
      loader: "file-loader"
    }]
  },

  plugins: [
    new webpack.DefinePlugin(envPluginConfig),
    new webpack.LoaderOptionsPlugin({
      options: {
        context: __dirname,
        postcss: [
          autoprefixer(),
        ]
      }
    })
  ]
};

module.exports = merge(target, common);

function packinize(obj){
  _.each(obj, (v, i) => {
    if(_.isString(v))
      obj[i] = JSON.stringify(v)
    else if(_.isObject(v) && !_.isFunction(v))
      packinize(v)
  })
  return obj
}

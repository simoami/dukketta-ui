const path = require('path')
const { NoEmitOnErrorsPlugin } = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const precss = require('precss')
const autoprefixer = require('autoprefixer')
const paths = require('./paths')

const publicPath = '/'

module.exports = {
  devtool: 'source-map',
  entry: [
    // 'webpack-hot-middleware/client',
    // 'react-hot-loader/patch', //require.resolve('react-hot-loader/patch'),

    paths.appIndexJs,
    // We include the app code last so that if there is a runtime error during
    // initialization, it doesn't blow up the WebpackDevServer client, and
    // changing JS code would still trigger a refresh.
  ],
  output: {
    // This is the URL that app is served from. We use "/" in development.
    publicPath: publicPath,
  },

  module: {
    noParse: [new RegExp('node_modules/localforage/dist/localforage.js')],
    rules: [{
      test: /\.scss$/,
      use: [
        { loader: 'style-loader' },
        {
          loader: 'css-loader',
          options: {
            localIdentName: '[hash:base64:5][path]-[local]',
          },
        },
        {
          loader: 'postcss-loader',
          options: {
            plugins: function() {
              return [
                precss,
                autoprefixer,
              ]
            },
          },
        },
        {
          loader: 'sass-loader',
          options: {
            sourceMap: true,
            data: '@import "variables";',
            includePaths: [
              path.join(__dirname, '..', '/src/pages/App/styles'),
            ],
          },
        },
      ],
    }],
  },

  plugins: [
    // new DefinePlugin({
    //   'process.env': {
    //     NODE_ENV: '"development"',
    //   },
    //   __DEVELOPMENT__: true,
    // }),
    // new webpack.HotModuleReplacementPlugin(),
    new NoEmitOnErrorsPlugin(),
    new HtmlWebpackPlugin({
      template: 'src/index.html',
    }),
  ],
  devServer: {
    host: 'localhost',
    port: 3000,
  },
}

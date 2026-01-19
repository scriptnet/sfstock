const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const path = require('path');

module.exports = merge(common, {
  mode: 'production',
  plugins: [
    // Genera el index.html en /dist basándose en tu archivo original
    new HtmlWebpackPlugin({
      template: './index.html',
      minify: {
        removeComments: true,
        collapseWhitespace: true,
        removeRedundantAttributes: true,
        useShortDoctype: true,
        removeEmptyAttributes: true,
        removeStyleLinkTypeAttributes: true,
        keepClosingSlash: true,
        minifyJS: true,
        minifyCSS: true,
        minifyURLs: true,
      },
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'css', to: 'css' },
        {
          from: 'img',
          to: 'img',
          globOptions: {
            ignore: ['**/*.ai'], // Ignora el archivo pesado de Illustrator
          },
        },
        // Archivos de identidad y SEO en la raíz
        { from: 'favicon.ico', to: '' },
        { from: 'icon_2.ico', to: '' },
        { from: 'icon_sf.svg', to: '' },
        { from: 'icon.png', to: '' },
        { from: 'site.webmanifest', to: '' },
        { from: 'robots.txt', to: '' },
        { from: 'sitemap.xml', to: '' }, // <-- ¡Asegúrate de que esto esté aquí!
        { from: '404.html', to: '' },
      ],
    }),
  ],
});

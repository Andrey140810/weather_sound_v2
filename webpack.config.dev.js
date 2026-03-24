const webpack = require("webpack");
const { merge } = require("webpack-merge");
const ESLintPlugin = require("eslint-webpack-plugin");
const commonConfig = require("./webpack.config.common");

module.exports = merge(commonConfig, {
  mode: "development",
  devtool: "inline-source-map",
  devServer: {
    port: 3003,
    hot: true,
    open: true,
  },
  plugins: [new webpack.HotModuleReplacementPlugin(), new ESLintPlugin({})],
});

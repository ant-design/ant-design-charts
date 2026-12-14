const { resolve } = require('node:path');
const { rspack } = require('@rspack/core');

const [name, globalName] = process.argv.slice(2);
const context = process.cwd();
const external = (name, root) => ({ root, commonjs: name, commonjs2: name, amd: name });
const swc = (parser) => ({
  loader: 'builtin:swc-loader',
  options: {
    jsc: { parser, target: 'es2017', transform: { react: { runtime: 'classic' } } },
  },
});

rspack(
  {
    context,
    entry: './src/index.ts',
    mode: 'production',
    target: ['web', 'es2017'],
    devtool: 'source-map',
    output: {
      path: resolve(context, 'dist'),
      filename: `${name}.min.js`,
      chunkFilename: '[id].min.js',
      library: { name: globalName, type: 'umd' },
    },
    resolve: {
      mainFields: ['module', 'main'],
      extensions: ['.ts', '.tsx', '.js'],
      fallback: { tty: false, os: false, util: false },
    },
    externals: {
      react: external('react', 'React'),
      'react-dom': external('react-dom', 'ReactDOM'),
      lodash: external('lodash', '_'),
    },
    module: {
      rules: [
        { test: /\.ts$/, use: swc({ syntax: 'typescript' }) },
        { test: /\.tsx$/, use: swc({ syntax: 'typescript', tsx: true }) },
        { test: /\.[cm]?jsx?$/, use: swc({ syntax: 'ecmascript', jsx: true }) },
      ],
    },
    plugins:
      process.env.MODE === 'ANALYZER'
        ? [new (require('webpack-bundle-analyzer').BundleAnalyzerPlugin)({ analyzerMode: 'static' })]
        : [],
    performance: { hints: false },
  },
  (error, stats) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
      return;
    }
    console.log(stats.toString({ colors: process.stdout.isTTY, modules: false }));
    if (stats.hasErrors()) process.exitCode = 1;
  },
);

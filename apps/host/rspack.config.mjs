import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';
import { withZephyr } from 'zephyr-repack-plugin';

const USE_ZEPHYR = Boolean(process.env.ZC);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Rspack configuration enhanced with Re.Pack defaults for React Native.
 *
 * Learn about Rspack configuration: https://rspack.dev/config/
 * Learn about Re.Pack configuration: https://re-pack.dev/docs/guides/configuration
 */

const config = (env) => {
  const { platform, mode } = env

  return {
    context: __dirname,
    entry: './index.js',
    resolve: {
      ...Repack.getResolveOptions(),
    },
    output: {
      // Unsure - for module federation HMR and runtime?
      uniqueName: 'react-native-host-app',
    },
    module: {
      rules: [
        {
          test: /\.[cm]?[jt]sx?$/,
          type: 'javascript/auto',
          use: {
            loader: '@callstack/repack/babel-swc-loader',
            parallel: true,
            options: {},
          },
        },
        ...Repack.getAssetTransformRules(),
      ],
    },
    plugins: [new Repack.RepackPlugin(), new Repack.plugins.ModuleFederationPluginV2({
      name: 'host',
      dts: false,
      remotes: {
        miniapp: `miniapp@http://localhost:9001/${platform}/miniapp.container.js.bundle`,
      },
      shared: {
        react: {
          singleton: true,
          eager: true
        },
        'react-native': {
          singleton: true,
          eager: true
        },
      },
    }),
    new Repack.plugins.HermesBytecodePlugin({
      enabled: mode === 'production',
      test: /\.(js)?bundle$/,
      exclude: /index.bundle$/,
    }),
    ],
  }
};

export default USE_ZEPHYR ? withZephyr()(config) : config;
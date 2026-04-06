const path = require("path");

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: [path.resolve(__dirname)],
          alias: {
            "@": path.resolve(__dirname),
          },
          extensions: [".js", ".jsx", ".json", ".ts", ".tsx"],
        },
      ],
      // Must be listed last — https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/#step-2-add-reanimateds-babel-plugin
      "react-native-reanimated/plugin",
    ],
  };
};

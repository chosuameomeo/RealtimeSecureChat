const path = require("path");
const { defineConfig } = require("vite");

const cryptoShim = path.resolve(__dirname, "client", "shims", "crypto.js");

module.exports = defineConfig({
  // UI entry lives here
  root: path.resolve(__dirname, "client", "ui"),

  server: {
    port: 5173,
    // (Optional) đổi WS_URL thành "/ws" và proxy qua Vite:
    // proxy: {
    //   "/ws": {
    //     target: "ws://localhost:3000",
    //     ws: true,
    //   },
    // },
  },


  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
    sourcemap: true,
  },


  resolve: {
    alias: [
      { find: /^crypto$/, replacement: cryptoShim },
      { find: /^node:crypto$/, replacement: cryptoShim },
    ],
  },
});

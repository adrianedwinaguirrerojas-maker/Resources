import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],

  format: ["esm", "cjs"],

  dts: true,

  sourcemap: true,

  clean: true,

  minify: false,

  splitting: false,

  noExternal: ["d3-geo", "d3-zoom", "d3-selection", "topojson-client"],

  external: [
    "react",
    "react-dom"
  ]
});
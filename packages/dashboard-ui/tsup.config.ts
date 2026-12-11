import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  tsconfig: "./tsconfig.build.json",
  clean: true,
  splitting: false,
  outDir: "dist",
  external: ["react", "react-dom", "lucide-react", "next",
    "next/*"],
  banner: {
    js: '"use client";'
  }
});
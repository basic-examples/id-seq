import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // https://vite.dev/guide/dep-pre-bundling.html#monorepos-and-linked-dependencies
  optimizeDeps: {
    include: ["id-seq-react"],
  },
  build: {
    commonjsOptions: { include: [/^@this-project\//] },
  },
});

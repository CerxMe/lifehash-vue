import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "/lifehash-vue/",
  plugins: [vue()],
  publicDir: "public",
  build: {
    outDir: "preview-dist",
    emptyOutDir: true,
  },
});

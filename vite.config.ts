import { rmSync } from "fs";
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import electron from "vite-electron-plugin";
import { customStart } from "vite-electron-plugin/plugin";

import rawFile from "./plugins/rawFile";

// element-plus 按需导入
import ElementPlus from "unplugin-element-plus/vite";

rmSync("dist-electron", { recursive: true, force: true });

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    electron({
      include: ["electron"],
      transformOptions: {
        sourcemap: !!process.env.VSCODE_DEBUG,
      },
      // Will start Electron via VSCode Debug
      plugins: process.env.VSCODE_DEBUG
        ? [
            customStart(
              debounce(() =>
                console.log(
                  /* For `.vscode/.debug.script.mjs` */ "[startup] Electron App"
                )
              )
            ),
          ]
        : undefined,
    }),
    ElementPlus(),
    rawFile(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});

function debounce<Fn extends (...args: any[]) => void>(fn: Fn, delay = 299) {
  let t: NodeJS.Timeout;
  return ((...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  }) as Fn;
}

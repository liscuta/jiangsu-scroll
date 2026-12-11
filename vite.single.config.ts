import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const artStubAbs = path.resolve(root, 'src/ui/art.single.ts')

// 单文件构建：44 张插画由打包脚本以惰性 <script type="text/plain"> 嵌入，
// 这里把 art.ts 的引用整体 alias 到只走 singleArtUrl 的桩，
// 避免 .webp 再以 data URL 形式被打进 JS bundle。
function singleArtStub(): Plugin {
  return {
    name: 'single-art-stub',
    enforce: 'pre',
    transform(_code, id) {
      if (!/[\\/]src[\\/]ui[\\/]art\\.ts$/.test(id.split('?')[0])) return null
      return { code: `export { artUrl } from ${JSON.stringify(artStubAbs)}\n`, map: null }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [singleArtStub(), react()],
  resolve: {
    alias: [
      { find: /^\.\/art$/, replacement: artStubAbs },
      { find: /^\.\.\/ui\/art$/, replacement: artStubAbs },
    ],
  },
  build: {
    outDir: '.tmp-single-build',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    modulePreload: false,
    rollupOptions: {
      output: {
        // 经典脚本：file:// 下 ES module 会被 CORS 拦截
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        assetFileNames: 'bundle.[ext]',
      },
    },
  },
})

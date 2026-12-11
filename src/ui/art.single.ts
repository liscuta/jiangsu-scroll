// 单文件构建专用桩（由 vite.single.config.ts 的 alias 接管）：
// 44 张插画由打包脚本以惰性 <script type="text/plain" data-asset="art/<slug>"> 嵌入，
// 不再经 import.meta.glob 把 .webp 打进 JS bundle。
import { singleArtUrl } from './assets'

export const artUrl = (slug: string): string | undefined => singleArtUrl(slug)

// 统一资源解析：单文件 HTML 模式下从 <script type="text/plain" data-asset> 惰性解码为 Blob URL，
// 否则回退到 public/ 静态路径（开发与常规构建行为完全不变）。
const cache = new Map<string, string>()

function assetEl(key: string): HTMLScriptElement | null {
  if (typeof document === 'undefined') return null
  return document.querySelector<HTMLScriptElement>(`script[data-asset="${key}"]`)
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64.trim())
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

function assetUrl(key: string): string | undefined {
  const el = assetEl(key)
  if (!el) return undefined
  const hit = cache.get(key)
  if (hit) return hit
  const mime = el.dataset.mime || 'application/octet-stream'
  const url = URL.createObjectURL(new Blob([b64ToBytes(el.textContent ?? '') as unknown as BlobPart], { type: mime }))
  cache.set(key, url)
  return url
}

export function coverUrl(file: string): string {
  return assetUrl(`covers/${file}`) ?? `${import.meta.env.BASE_URL}covers/${file}`
}

export function soundUrl(file: string): string {
  return assetUrl(`sound/${file}`) ?? `${import.meta.env.BASE_URL}sound/${file}`
}

export function singleArtUrl(slug: string): string | undefined {
  return assetUrl(`art/${slug}`)
}

// 单文件模式下直接由 base64 解码，绝不 fetch()——file:// 下 fetch 会被 CORS 拦截
export async function loadSoundArrayBuffer(file: string): Promise<ArrayBuffer> {
  const el = assetEl(`sound/${file}`)
  if (el) {
    const bytes = b64ToBytes(el.textContent ?? '')
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer
  }
  const r = await fetch(soundUrl(file))
  return r.arrayBuffer()
}

import { parseInline } from '../stories/schema'
import { useLang } from './lang'

// 行内文本渲染：普通片段走简繁转换，[[id|文字]] 渲染为可点的风物笺标记。
export default function Inline({ text, opened, onCodex }: {
  text: string
  opened: string[]
  onCodex: (id: string) => void
}) {
  const { tr } = useLang()
  return (
    <>
      {parseInline(text).map((p, i) =>
        typeof p === 'string' ? (
          <span key={i}>{tr(p)}</span>
        ) : (
          <button
            key={i}
            type="button"
            data-sfx="page"
            className={`codex-mark${opened.includes(p.id) ? ' is-read' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onCodex(p.id)
            }}
          >
            {tr(p.text)}
          </button>
        ),
      )}
    </>
  )
}

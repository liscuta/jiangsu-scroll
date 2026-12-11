import { useId } from 'react'

// 朱砂方印：白文（红底字色透出纸色），边缘用位移滤镜做残破感——滤镜只作用于印底，字保持清晰。
// 为便于今人识读，排字自左而右、自上而下（2 字横排，4 字 2×2）。
function layout(chars: string[]): { ch: string; x: number; y: number; size: number }[] {
  const n = chars.length
  const Lx = 17, Rx = 36
  if (n === 1) return [{ ch: chars[0], x: 26, y: 26, size: 30 }]
  if (n === 2) return [
    { ch: chars[0], x: Lx, y: 26, size: 24 },
    { ch: chars[1], x: Rx, y: 26, size: 24 },
  ]
  if (n === 3) return [
    { ch: chars[0], x: Lx, y: 14, size: 20 },
    { ch: chars[1], x: Rx, y: 14, size: 20 },
    { ch: chars[2], x: 26, y: 38, size: 20 },
  ]
  return [
    { ch: chars[0], x: Lx, y: 14, size: 20 },
    { ch: chars[1], x: Rx, y: 14, size: 20 },
    { ch: chars[2], x: Lx, y: 38, size: 20 },
    { ch: chars[3], x: Rx, y: 38, size: 20 },
  ]
}

export default function Seal({ text, size = 'md', drop = false, label }: {
  text: string
  size?: 'sm' | 'md' | 'lg'
  drop?: boolean
  label?: string
}) {
  const id = useId().replace(/:/g, '')
  const chars = [...text].slice(0, 4)
  return (
    <svg
      className={`seal${size === 'sm' ? ' seal--sm' : size === 'lg' ? ' seal--lg' : ''}${drop ? ' seal--drop' : ''}`}
      viewBox="0 0 52 52"
      role="img"
      aria-label={label ?? text}
    >
      <defs>
        <filter id={`rough-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`}>
        <rect x="2" y="2" width="48" height="48" rx="2" fill="#a8322a" />
        <rect x="5" y="5" width="42" height="42" rx="1" fill="none" stroke="#f3eee2" strokeWidth="1.2" opacity="0.9" />
      </g>
      {layout(chars).map((c, i) => (
        <text
          key={i}
          x={c.x}
          y={c.y}
          fontSize={c.size}
          fill="#f3eee2"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'Songti SC','STSong','Noto Serif SC',serif"
          fontWeight="700"
        >
          {c.ch}
        </text>
      ))}
    </svg>
  )
}

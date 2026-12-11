import { useEffect } from 'react'
import { canal, lakes, mapExtraCities, MAP_BOUNDS, REGION_LABEL, route, yangtze } from '../data/route'
import Seal from './Seal'
import { useLang } from './lang'

const W = 600
const H = 560
const px = (lon: number) => ((lon - MAP_BOUNDS.lonMin) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin)) * W
const py = (lat: number) => ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * H

// 折线转为平滑二次曲线路径
function smooth(points: [number, number][]): string {
  const pts = points.map(([lo, la]) => [px(lo), py(la)])
  if (pts.length < 2) return ''
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2
    const my = (pts[i][1] + pts[i + 1][1]) / 2
    d += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`
  }
  const last = pts[pts.length - 1]
  return d + ` L${last[0].toFixed(1)},${last[1].toFixed(1)}`
}

// 水墨江苏水脉图：长江、京杭大运河、太湖、洪泽湖；走过的城市盖印，未走的淡墨点
export default function MapModal({ writtenIds, visitedIds, onClose }: {
  writtenIds: string[] // 已写成章节的 id
  visitedIds: string[] // 已走到的章节 id
  onClose: () => void
}) {
  const { tr } = useLang()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
        return
      }
      if ([' ', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && !(document.activeElement instanceof HTMLButtonElement)) e.stopPropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  const dots = [
    ...route.map((r) => ({ city: r.city.split(' · ')[0], lon: r.lon, lat: r.lat, ch: r.chapterId, seal: r.sealText, accent: r.accent })),
    ...mapExtraCities.map((c) => ({ city: c.city, lon: c.lon, lat: c.lat, ch: c.chapterId, seal: '', accent: '#7f6a58' })),
  ]

  return (
    <div className="map-scrim" data-sfx="click" onClick={onClose}>
      <div className="map-card" role="dialog" aria-modal="true" aria-label={tr('江苏水脉图')} onClick={(e) => e.stopPropagation()}>
        <button className="drawer-close" onClick={onClose} aria-label={tr('关闭')}>✕</button>
        <h3>{tr('江苏水脉图')}</h3>
        <p className="map-sub">
          {tr('一江一运河，十三城。四大文脉：')}{(['jinling', 'wuyun', 'huaiyang', 'chuhan'] as const).map((r) => tr(REGION_LABEL[r])).join(' · ')}
        </p>
        <svg className="map-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr('江苏水脉图')}>
          <defs>
            <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" />
            </filter>
            <radialGradient id="lakeg" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#86aab4" stopOpacity="0.55" />
              <stop offset="1" stopColor="#86aab4" stopOpacity="0.12" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width={W} height={H} fill="#efe8d6" opacity="0.6" />
          <g filter="url(#ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {lakes.map((l) => (
              <ellipse key={l.name} cx={px(l.lon)} cy={py(l.lat)} rx={l.rx * (W / 5.6)} ry={l.ry * (H / 4.5)} fill="url(#lakeg)" stroke="#5d8590" strokeWidth="1.2" opacity="0.9" />
            ))}
            <path d={smooth(yangtze)} stroke="#4f7a86" strokeWidth="5" opacity="0.38" />
            <path d={smooth(yangtze)} stroke="#2e5963" strokeWidth="1.6" />
            <path d={smooth(canal)} stroke="#9b6b3a" strokeWidth="4" opacity="0.28" strokeDasharray="1 0" />
            <path d={smooth(canal)} stroke="#7b5330" strokeWidth="1.4" strokeDasharray="6 4" />
          </g>
          <text className="map-water" x={px(118.9) - 4} y={py(31.55)}>{tr('长江')}</text>
          <text className="map-water" x={px(119.65)} y={py(33.1)}>{tr('京杭大运河')}</text>
          <text className="map-water" x={px(120.2) - 12} y={py(31.2) + 4}>{tr('太湖')}</text>
          <text className="map-water" x={px(118.6) - 20} y={py(33.3) + 4}>{tr('洪泽湖')}</text>
          <text className="map-water" x={px(121.35)} y={py(34.2)}>{tr('黄海')}</text>
          {dots.map((d) => {
            const x = px(d.lon), y = py(d.lat)
            const visited = visitedIds.includes(d.ch)
            const written = writtenIds.includes(d.ch)
            return (
              <g key={d.city}>
                {visited && d.seal ? (
                  <foreignObject x={x - 15} y={y - 15} width="30" height="30">
                    <Seal text={d.seal} size="sm" label={d.city} />
                  </foreignObject>
                ) : (
                  <circle cx={x} cy={y} r={written ? 5 : 3.5} fill={written ? '#22201c' : '#b3a994'} opacity={written ? 0.85 : 0.7} />
                )}
                <text className={`map-city-name${written ? '' : ' is-future'}`} x={x + (visited && d.seal ? 18 : 9)} y={y + 4}>{tr(d.city)}</text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

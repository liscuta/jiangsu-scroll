// 十二章路线表：卷首切片、水脉地图共用。章剧本未写时，这里已有城市骨架。
export type Region = 'jinling' | 'wuyun' | 'huaiyang' | 'chuhan'

export interface RouteStop {
  chapterId: string
  city: string
  sealText: string
  region: Region
  accent: string
  lon: number
  lat: number
  poem: string
}

export const REGION_LABEL: Record<Region, string> = {
  jinling: '金陵',
  wuyun: '吴韵',
  huaiyang: '淮扬',
  chuhan: '楚汉',
}

export const route: RouteStop[] = [
  { chapterId: 'ch01', city: '南京', sealText: '金陵', region: 'jinling', accent: '#b07a3a', lon: 118.8, lat: 32.06, poem: '朱雀桥边野草花，乌衣巷口夕阳斜' },
  { chapterId: 'ch02', city: '苏州', sealText: '姑苏', region: 'wuyun', accent: '#3d6b73', lon: 120.58, lat: 31.3, poem: '姑苏城外寒山寺，夜半钟声到客船' },
  { chapterId: 'ch03', city: '无锡', sealText: '梁溪', region: 'wuyun', accent: '#4a7a86', lon: 120.31, lat: 31.49, poem: '太湖佳绝处，毕竟在西南' },
  { chapterId: 'ch04', city: '常州', sealText: '龙城', region: 'wuyun', accent: '#6a7f6a', lon: 119.97, lat: 31.81, poem: '千年运河绕城过' },
  { chapterId: 'ch05', city: '镇江', sealText: '京口', region: 'jinling', accent: '#7a8a8a', lon: 119.45, lat: 32.2, poem: '京口瓜洲一水间，钟山只隔数重山' },
  { chapterId: 'ch06', city: '扬州', sealText: '广陵', region: 'huaiyang', accent: '#5f8a5a', lon: 119.41, lat: 32.39, poem: '烟花三月下扬州' },
  { chapterId: 'ch07', city: '泰州', sealText: '海陵', region: 'huaiyang', accent: '#7c9266', lon: 119.92, lat: 32.46, poem: '水乡河网，一船一村' },
  { chapterId: 'ch08', city: '南通', sealText: '崇川', region: 'huaiyang', accent: '#6b8aa0', lon: 120.89, lat: 31.98, poem: '江海交汇处' },
  { chapterId: 'ch09', city: '盐城', sealText: '瓢城', region: 'huaiyang', accent: '#8a9a7a', lon: 120.16, lat: 33.35, poem: '海盐之乡，候鸟栖息' },
  { chapterId: 'ch10', city: '淮安', sealText: '淮阴', region: 'huaiyang', accent: '#7a8f70', lon: 119.02, lat: 33.61, poem: '南船北马，运河之都' },
  { chapterId: 'ch11', city: '连云港 · 宿迁', sealText: '海州', region: 'chuhan', accent: '#7f6a58', lon: 119.22, lat: 34.6, poem: '山海之间，西楚故里' },
  { chapterId: 'ch12', city: '徐州', sealText: '彭城', region: 'chuhan', accent: '#8e3b2e', lon: 117.28, lat: 34.21, poem: '大风起兮云飞扬' },
]

// 地图补充点：宿迁与第十一章同章，在地图上单独成点
export const mapExtraCities: { city: string; lon: number; lat: number; chapterId: string }[] = [
  { city: '宿迁', lon: 118.28, lat: 33.96, chapterId: 'ch11' },
]

// 水脉折线（经纬度）
export const yangtze: [number, number][] = [
  [118.4, 31.7], [118.75, 32.1], [119.4, 32.25], [119.9, 32.15], [120.3, 31.95], [120.85, 31.9], [121.8, 31.6],
]
export const canal: [number, number][] = [
  [117.9, 34.3], [118.3, 33.95], [119.0, 33.6], [119.45, 32.8], [119.43, 32.35], [119.45, 32.2], [119.95, 31.78], [120.3, 31.55], [120.6, 31.3], [120.65, 30.95],
]
export const lakes = [
  { name: '太湖', lon: 120.2, lat: 31.2, rx: 0.42, ry: 0.28 },
  { name: '洪泽湖', lon: 118.6, lat: 33.3, rx: 0.4, ry: 0.22 },
]

export const MAP_BOUNDS = { lonMin: 116.3, lonMax: 121.9, latMin: 30.7, latMax: 35.2 }

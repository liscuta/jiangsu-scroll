export const SLUGS = ['jl-studio', 'jl-loom', 'jl-wall', 'jl-qinhuai', 'jl-gold', 'jl-note', 'gs-pingjiang', 'gs-embroidery', 'gs-garden', 'gs-songjin', 'gs-kunqu', 'wx-huishan', 'wx-zisha', 'wx-taihu', 'wx-xiju', 'cz-canal', 'cz-shubi', 'cz-mogu', 'zj-xijindu', 'zj-vinegar', 'zj-jinshan', 'yz-shouxihu', 'yz-diaoban', 'yz-lacquer', 'yz-teahouse', 'tz-duotian', 'tz-huichuan', 'tz-academy', 'nt-lanyin', 'nt-kite', 'nt-haohe', 'yc-salt', 'yc-wetland', 'yc-crane', 'ha-caoyun', 'ha-qingkou', 'ha-banquet', 'hz-yuntai', 'hz-xichu', 'hz-cellar', 'xz-huaxiang', 'xz-bingmayong', 'xz-yunlong', 'xz-finale'];
export async function loadScene(slug) {
  const m = await import('./' + slug + '.js');
  if (!m || !m.default || typeof m.default.draw !== 'function') throw new Error('bad scene module: ' + slug);
  return m.default;
}

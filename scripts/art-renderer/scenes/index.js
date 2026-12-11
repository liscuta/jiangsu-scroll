export const SLUGS = ['jl-studio', 'jl-loom', 'jl-wall', 'jl-qinhuai', 'jl-gold', 'jl-note', 'gs-pingjiang', 'gs-embroidery', 'gs-garden', 'gs-songjin', 'gs-kunqu'];
export async function loadScene(slug) {
  const m = await import('./' + slug + '.js');
  if (!m || !m.default || typeof m.default.draw !== 'function') throw new Error('bad scene module: ' + slug);
  return m.default;
}

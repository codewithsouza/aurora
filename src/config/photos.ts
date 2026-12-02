/**
 * Fotos do site. Se os arquivos existirem em src/assets/photos (gerados por
 * `npm run fotos` ou colocados à mão, ex.: hero-900.jpg), o site usa os locais,
 * otimizados pelo Vite. Senão, cai para o CDN do Unsplash.
 * Lista de fotos e larguras: photos.json.
 */
import cfg from './photos.json'

type Name = keyof typeof cfg.photos
export interface Photo { src: string; srcSet: string }

const local = import.meta.glob('../assets/photos/*.{jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const localFile = (name: string, w: number) =>
  local[`../assets/photos/${name}-${w}.webp`] ?? local[`../assets/photos/${name}-${w}.jpg`] ?? local[`../assets/photos/${name}-${w}.jpeg`]

const remote = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

function photo(name: Name): Photo {
  const id = cfg.photos[name]
  const urls = cfg.widths.map((w) => [localFile(name, w) ?? remote(id, w), w] as const)
  const mid = urls[Math.min(1, urls.length - 1)][0]
  return { src: mid, srcSet: urls.map(([u, w]) => `${u} ${w}w`).join(', ') }
}

export const photos = {
  hero: photo('hero'),
  care: photo('care'),
  gallery: (['galeria-1', 'galeria-2', 'galeria-3', 'galeria-4', 'galeria-5'] as const).map(photo),
}

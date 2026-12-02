// Baixa as fotos de src/config/photos.json para src/assets/photos (uma por largura),
// para o site não depender do CDN do Unsplash. Uso: npm run fotos
import { mkdir, writeFile, access } from 'node:fs/promises'
import { readFileSync } from 'node:fs'

const cfg = JSON.parse(readFileSync(new URL('../src/config/photos.json', import.meta.url), 'utf8'))
const dir = new URL('../src/assets/photos/', import.meta.url)
await mkdir(dir, { recursive: true })

let ok = 0
for (const [name, id] of Object.entries(cfg.photos)) {
  for (const w of cfg.widths) {
    const file = new URL(`${name}-${w}.jpg`, dir)
    try { await access(file); ok++; continue } catch { /* não existe: baixa */ }
    const url = `https://images.unsplash.com/${id}?auto=format&fm=jpg&fit=crop&w=${w}&q=80`
    const res = await fetch(url)
    if (!res.ok) { console.error(`✗ ${name}-${w}: HTTP ${res.status}`); continue }
    await writeFile(file, Buffer.from(await res.arrayBuffer()))
    console.log(`✓ ${name}-${w}.jpg`)
    ok++
  }
}
console.log(`${ok} arquivos em src/assets/photos`)

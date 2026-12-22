/**
 * Generates the favicon set from one SVG monogram.
 *
 *   npm run gen:assets
 *
 * Run offline. The PNGs are committed, so the build and the CI runner never
 * need sharp. Re-run only when the mark changes. The Open Graph cards are made
 * by scripts/gen-og.mjs instead: sharp rasterises SVG through librsvg, which
 * can't use the site's web fonts.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')

// The v5 colours, on a deep green tile: a favicon sits on browser chrome of either
// theme, and the dark tile holds its shape on both.
const DEEP = '#06302a'
const MINT = '#97e0b2'
const PINK = '#ff9cc2'

/** Monogram: a mint A with a pink crossbar, the colours seen through the lens. */
const monogram = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${DEEP}"/>
  <path d="M17 51 32 13 47 51" fill="none" stroke="${MINT}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M23.5 39.5h17" fill="none" stroke="${PINK}" stroke-width="7" stroke-linecap="round"/>
</svg>
`

const png = (svg, size) =>
  sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer()

await mkdir(publicDir, { recursive: true })
await writeFile(join(publicDir, 'favicon.svg'), monogram)

for (const [name, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['favicon-192.png', 192],
  ['favicon-512.png', 512],
]) {
  await writeFile(join(publicDir, name), await png(monogram, size))
}

console.log('Wrote favicon.svg and 4 PNG icons to public/')

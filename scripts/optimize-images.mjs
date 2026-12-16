/**
 * Builds the responsive image set used by the portfolio.
 *
 * Source screenshots live in design-assets/screenshots (full-size originals
 * kept out of the production bundle). This script crops the browser scrollbar
 * from the right edge of each capture, normalises the aspect ratio and writes
 * AVIF, WebP and JPEG fallbacks into public/images.
 *
 * Usage: npm run images
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const screenshotsDir = path.join(root, 'design-assets', 'screenshots')
const portraitDir = path.join(root, 'design-assets', 'portrait')
const projectsOut = path.join(root, 'public', 'images', 'projects')
const imagesOut = path.join(root, 'public', 'images')

const ASPECT = 1332 / 926
const PROJECT_WIDTHS = [640, 960, 1332, 1600]
const PORTRAIT_WIDTHS = [480, 720, 900]
const CROP_RIGHT = 16 // browser scrollbar captured at the right edge

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`

async function writeVariants(pipeline, outBase, widths, heightFor) {
  const results = []
  for (const width of widths) {
    const height = heightFor(width)
    const resized = () => pipeline.clone().resize({ width, height, fit: 'cover', position: 'centre' })

    const [avif, webp] = await Promise.all([
      resized().avif({ quality: 52, effort: 4, chromaSubsampling: '4:2:0' }).toFile(`${outBase}-${width}.avif`),
      resized().webp({ quality: 80, effort: 5 }).toFile(`${outBase}-${width}.webp`),
    ])
    results.push([`${path.basename(outBase)}-${width}.avif`, avif.size], [`${path.basename(outBase)}-${width}.webp`, webp.size])

    if (width === widths[widths.length - 1] || width === widths[0] && widths.length === 1) {
      const jpg = await resized().jpeg({ quality: 82, mozjpeg: true }).toFile(`${outBase}-${width}.jpg`)
      results.push([`${path.basename(outBase)}-${width}.jpg`, jpg.size])
    }
  }
  return results
}

async function main() {
  await mkdir(projectsOut, { recursive: true })
  await mkdir(imagesOut, { recursive: true })

  const report = []
  const files = (await readdir(screenshotsDir)).filter((file) => /\.(jpe?g|png)$/i.test(file))

  for (const file of files) {
    const id = path.basename(file, path.extname(file))
    const src = path.join(screenshotsDir, file)
    const meta = await sharp(src).metadata()
    const cropWidth = Math.max(1, meta.width - CROP_RIGHT)
    const pipeline = sharp(src).extract({ left: 0, top: 0, width: cropWidth, height: meta.height })
    const rows = await writeVariants(pipeline, path.join(projectsOut, id), PROJECT_WIDTHS, (width) => Math.round(width / ASPECT))
    const total = rows.reduce((sum, [, size]) => sum + size, 0)
    report.push(`${id.padEnd(12)} ${String(meta.width)}x${meta.height} → ${rows.length} files, ${kb(total)}`)
  }

  const portraitFile = (await readdir(portraitDir)).find((file) => /\.(jpe?g|png)$/i.test(file))
  if (portraitFile) {
    const src = path.join(portraitDir, portraitFile)
    const meta = await sharp(src).metadata()
    const pipeline = sharp(src)
    const rows = await writeVariants(pipeline, path.join(imagesOut, 'portrait'), PORTRAIT_WIDTHS, (width) => Math.round(width / (meta.width / meta.height)))
    const total = rows.reduce((sum, [, size]) => sum + size, 0)
    report.push(`${'portrait'.padEnd(12)} ${String(meta.width)}x${meta.height} → ${rows.length} files, ${kb(total)}`)
  }

  console.log(report.join('\n'))
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

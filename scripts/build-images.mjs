// Pre-generates resized WebP copies of every local image so next/image works
// with a static export (no image-optimisation server). The custom loader in
// src/lib/image-loader.ts maps each requested width to one of these files.
import { readdir, mkdir, stat } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

export const WIDTHS = [256, 384, 640, 828, 1080, 1200, 1920]
const SOURCE_DIRS = ["images", "brand"]
const PUBLIC = path.resolve("public")
const OUT = path.join(PUBLIC, "_img")

async function isFresh(src, dest) {
  try {
    const [s, d] = await Promise.all([stat(src), stat(dest)])
    return d.mtimeMs >= s.mtimeMs
  } catch {
    return false
  }
}

let written = 0
for (const dir of SOURCE_DIRS) {
  const files = (await readdir(path.join(PUBLIC, dir))).filter((f) => /\.(jpe?g|png)$/i.test(f))
  await mkdir(path.join(OUT, dir), { recursive: true })
  for (const file of files) {
    const src = path.join(PUBLIC, dir, file)
    const base = file.replace(/\.(jpe?g|png)$/i, "")
    for (const w of WIDTHS) {
      const dest = path.join(OUT, dir, `${base}-${w}.webp`)
      if (await isFresh(src, dest)) continue
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest)
      written++
    }
  }
}
console.log(`build-images: ${written} file(s) written to public/_img`)

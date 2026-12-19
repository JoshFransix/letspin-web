// Turns the raw generated art into game-ready sprites plus a manifest of measured positions.
// Usage: node scripts/art.mjs [sourceDir]
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = path.resolve(process.argv[2] ?? '../letspin-art-refs/new')
const OUT = path.resolve('src/assets/scene')
mkdirSync(OUT, { recursive: true })

const files = readdirSync(SOURCE)
const manifest = {}

function find(prefix) {
  const name = files.find((file) => file.startsWith(prefix))
  if (!name) throw new Error(`Missing ${prefix}* in ${SOURCE}`)
  return path.join(SOURCE, name)
}

async function load(prefix) {
  const { data, info } = await sharp(find(prefix)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

const at = (img, x, y) => (y * img.width + x) * 4

function keyColor(img, match) {
  for (let i = 0; i < img.data.length; i += 4) {
    if (match(img.data[i], img.data[i + 1], img.data[i + 2])) img.data[i + 3] = 0
  }
}

const isKeyBlue = (r, g, b) => b > 170 && r < 70 && g < 70

// Removes a flat background by flooding inward from the image border, so matching colours inside the art survive.
function floodBackground(img, tolerance = 48) {
  const { width, height, data } = img
  const seed = [data[0], data[1], data[2]]
  const close = (i) => Math.abs(data[i] - seed[0]) + Math.abs(data[i + 1] - seed[1]) + Math.abs(data[i + 2] - seed[2]) <= tolerance
  const seen = new Uint8Array(width * height)
  const stack = []
  for (let x = 0; x < width; x++) stack.push(x, (height - 1) * width + x)
  for (let y = 0; y < height; y++) stack.push(y * width, y * width + width - 1)
  while (stack.length) {
    const p = stack.pop()
    if (seen[p]) continue
    seen[p] = 1
    const i = p * 4
    if (data[i + 3] === 0 || close(i)) {
      data[i + 3] = 0
      const x = p % width
      if (x > 0) stack.push(p - 1)
      if (x < width - 1) stack.push(p + 1)
      if (p >= width) stack.push(p - width)
      if (p < width * (height - 1)) stack.push(p + width)
    }
  }
}

function bbox(img, alphaMin = 24) {
  let x0 = img.width,
    y0 = img.height,
    x1 = -1,
    y1 = -1
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      if (img.data[at(img, x, y) + 3] >= alphaMin) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
}

// Groups opaque pixels into runs along one axis and returns the `count` widest runs in order.
function runs(img, axis, count, alphaMin = 24) {
  const length = axis === 'x' ? img.width : img.height
  const other = axis === 'x' ? img.height : img.width
  const filled = []
  for (let a = 0; a < length; a++) {
    let hit = false
    for (let b = 0; b < other && !hit; b++) {
      const i = axis === 'x' ? at(img, a, b) : at(img, b, a)
      hit = img.data[i + 3] >= alphaMin
    }
    filled.push(hit)
  }
  const found = []
  let start = -1
  for (let a = 0; a <= length; a++) {
    if (a < length && filled[a]) {
      if (start < 0) start = a
    } else if (start >= 0) {
      found.push({ start, end: a - 1 })
      start = -1
    }
  }
  return found
    .sort((p, q) => q.end - q.start - (p.end - p.start))
    .slice(0, count)
    .sort((p, q) => p.start - q.start)
}

function crop(img, { x, y, w, h }) {
  const out = { width: w, height: h, data: Buffer.alloc(w * h * 4) }
  for (let row = 0; row < h; row++) img.data.copy(out.data, row * w * 4, at(img, x, y + row), at(img, x + w, y + row))
  return out
}

const toSharp = (img) => sharp(img.data, { raw: { width: img.width, height: img.height, channels: 4 } })

async function save(name, img) {
  await toSharp(img)
    .webp({ nearLossless: true, quality: 60, effort: 6 })
    .toFile(path.join(OUT, `${name}.webp`))
  manifest[name] = { ...(manifest[name] ?? {}), w: img.width, h: img.height }
}

// Splits a row of frames into equal cells, each bottom-aligned and horizontally centred.
async function strip(name, img, count, axis = 'x') {
  const parts = runs(img, axis, count)
  if (parts.length !== count) throw new Error(`${name}: expected ${count} frames, found ${parts.length}`)
  const frames = parts.map((part) =>
    axis === 'x'
      ? crop(img, { x: part.start, y: 0, w: part.end - part.start + 1, h: img.height })
      : crop(img, { x: 0, y: part.start, w: img.width, h: part.end - part.start + 1 }),
  )
  const boxes = frames.map((frame) => bbox(frame))
  const cellW = Math.max(...boxes.map((box) => box.w))
  const cellH = Math.max(...boxes.map((box) => box.h))
  const sheet = { width: axis === 'x' ? cellW * count : cellW, height: axis === 'x' ? cellH : cellH * count, data: null }
  sheet.data = Buffer.alloc(sheet.width * sheet.height * 4)
  frames.forEach((frame, i) => {
    const box = boxes[i]
    const ox = (axis === 'x' ? i * cellW : 0) + Math.floor((cellW - box.w) / 2)
    const oy = (axis === 'x' ? 0 : i * cellH) + (cellH - box.h)
    for (let row = 0; row < box.h; row++) {
      frame.data.copy(sheet.data, ((oy + row) * sheet.width + ox) * 4, at(frame, box.x, box.y + row), at(frame, box.x + box.w, box.y + row))
    }
  })
  await save(name, sheet)
  manifest[name] = {
    ...manifest[name],
    frames: count,
    frameW: axis === 'x' ? cellW : sheet.width,
    frameH: axis === 'x' ? sheet.height : cellH,
  }
}

// Finds dark blobs (holes) inside a region using a flood fill over pixels darker than `luma`.
function darkBlobs(img, region, luma, minArea) {
  const seen = new Uint8Array(img.width * img.height)
  const blobs = []
  const dark = (x, y) => {
    const i = at(img, x, y)
    return img.data[i + 3] > 200 && 0.3 * img.data[i] + 0.59 * img.data[i + 1] + 0.11 * img.data[i + 2] < luma
  }
  for (let y = region.y; y < region.y + region.h; y++) {
    for (let x = region.x; x < region.x + region.w; x++) {
      const p = y * img.width + x
      if (seen[p] || !dark(x, y)) continue
      let x0 = x,
        x1 = x,
        y0 = y,
        y1 = y,
        area = 0
      const stack = [p]
      while (stack.length) {
        const q = stack.pop()
        if (seen[q]) continue
        const qx = q % img.width,
          qy = Math.floor(q / img.width)
        if (qx < region.x || qx >= region.x + region.w || qy < region.y || qy >= region.y + region.h || !dark(qx, qy)) continue
        seen[q] = 1
        area++
        x0 = Math.min(x0, qx)
        x1 = Math.max(x1, qx)
        y0 = Math.min(y0, qy)
        y1 = Math.max(y1, qy)
        stack.push(q - 1, q + 1, q - img.width, q + img.width)
      }
      if (area >= minArea) blobs.push({ x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, area })
    }
  }
  return blobs
}

async function scene() {
  const sky = await load('10-')
  await save('sky', sky)

  for (const [prefix, name] of [
    ['11-', 'city-mid'],
    ['12-', 'city-near'],
  ])
    await save(name, await load(prefix))

  const near = await load('12-')
  const holes = darkBlobs(near, { x: 0, y: Math.floor(near.height * 0.4), w: near.width, h: Math.floor(near.height * 0.35) }, 30, 600)
    .filter((blob) => blob.w >= 30 && blob.w <= 120 && Math.abs(blob.w - blob.h) < blob.w * 0.25)
    .sort((a, b) => b.area - a.area)
    .slice(0, 2)
    .sort((a, b) => a.x - b.x)
  manifest.fans = holes.map((hole) => ({ x: hole.x + hole.w / 2, y: hole.y + hole.h / 2, d: Math.max(hole.w, hole.h) }))

  await strip('fan', await load('13-'), 4)

  const haze = await load('14-')
  const bands = runs(haze, 'y', 4)
  for (const [i, band] of bands.entries()) {
    const piece = crop(haze, { x: 0, y: band.start, w: haze.width, h: band.end - band.start + 1 })
    await save(`haze-${i + 1}`, crop(piece, bbox(piece)))
  }

  for (const [prefix, name] of [
    ['15-', 'crowd-back'],
    ['16-', 'crowd-mid'],
    ['17-', 'crowd-front'],
  ]) {
    const crowd = await load(prefix)
    const box = bbox(crowd)
    await save(name, crop(crowd, { x: 0, y: box.y, w: crowd.width, h: crowd.height - box.y }))
  }
}

async function cabinet() {
  const cab = await load(process.env.CABINET ?? '21-')
  let screen = { x: cab.width, y: cab.height, w: 0, h: 0 }
  let sx1 = -1,
    sy1 = -1
  for (let y = 0; y < cab.height; y++) {
    for (let x = 0; x < cab.width; x++) {
      const i = at(cab, x, y)
      if (cab.data[i + 3] > 200 && isKeyBlue(cab.data[i], cab.data[i + 1], cab.data[i + 2])) {
        screen.x = Math.min(screen.x, x)
        screen.y = Math.min(screen.y, y)
        sx1 = Math.max(sx1, x)
        sy1 = Math.max(sy1, y)
      }
    }
  }
  keyColor(cab, isKeyBlue)
  const box = bbox(cab)
  const trimmed = crop(cab, box)
  screen = { x: screen.x - box.x, y: screen.y - box.y, w: sx1 - screen.x + 1, h: sy1 - screen.y + 1 }

  const panel = { x: 0, y: screen.y + screen.h, w: trimmed.width, h: Math.floor(trimmed.height * 0.22) }
  const buttonHoles = darkBlobs(trimmed, panel, 28, 150)
    .filter((blob) => blob.w >= 30 && blob.w <= 120 && blob.w > blob.h * 1.2 && blob.w < blob.h * 3)
    .sort((a, b) => b.area - a.area)
    .slice(0, 4)
    .sort((a, b) => a.x - b.x)

  await save('cabinet', trimmed)
  manifest.cabinet = { ...manifest.cabinet, screen, holes: buttonHoles.map(({ x, y, w, h }) => ({ x, y, w, h })) }

  const marquee = await load('22-')
  await save('marquee', crop(marquee, bbox(marquee)))

  // The marquee box is the dark recessed panel above the screen; find it as the largest dark blob up there.
  const [slot] = darkBlobs(trimmed, { x: 0, y: 0, w: trimmed.width, h: screen.y }, 34, 800).sort((a, b) => b.area - a.area)
  if (slot) manifest.cabinet.marqueeSlot = { x: slot.x, y: slot.y, w: slot.w, h: slot.h }
}

async function controls() {
  await strip('buttons', await load('23-'), 6)
  const joystick = await load('24-')
  floodBackground(joystick)
  await strip('joystick', joystick, 3)
}

async function screenParts() {
  if (files.some((file) => file.startsWith('30-'))) await save('screen-interior', await load('30-'))
  if (files.some((file) => file.startsWith('31-'))) {
    const podium = await load('31-')
    floodBackground(podium)
    await strip('podium', podium, 2)
  }
}

await scene()
await cabinet()
await controls()
await screenParts()

writeFileSync(path.join(OUT, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
console.log(JSON.stringify(manifest, null, 2))

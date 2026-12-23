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

// Files are shrunk to what the largest screens actually draw; the manifest keeps native sizes, which layout relies on.
const ENCODE = {
  sky: { quality: 80 },
  'city-mid': { quality: 82 },
  'city-near': { quality: 82 },
  fan: { scale: 0.6, quality: 85 },
  'screen-interior': { scale: 0.6, quality: 70 },
  wheel: { scale: 0.5, quality: 88 },
  pointer: { scale: 0.6 },
  'tv-head': { scale: 0.5 },
  podium: { scale: 0.6 },
  'game-window': { scale: 0.6 },
  'locked-tape': { scale: 0.6, quality: 85 },
  'play-button': { scale: 0.6 },
  panel: { quality: 85 },
  marquee: { quality: 88 },
}

async function save(name, img) {
  const { scale = 1, quality } = ENCODE[name] ?? (name.startsWith('haze-') || name.startsWith('crowd-') ? { quality: 82 } : {})
  let pipeline = toSharp(img)
  if (scale !== 1) pipeline = pipeline.resize(Math.round(img.width * scale), Math.round(img.height * scale), { kernel: 'lanczos3' })
  await pipeline
    .webp(quality ? { quality, alphaQuality: 90, effort: 6 } : { nearLossless: true, quality: 60, effort: 6 })
    .toFile(path.join(OUT, `${name}.webp`))
  manifest[name] = { ...(manifest[name] ?? {}), w: img.width, h: img.height }
}

// Splits a row of frames into equal cells, each bottom-aligned and horizontally centred.
async function strip(name, img, count, axis = 'x', prepare = () => ({})) {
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
  const extra = prepare(sheet, { cellW, cellH })
  await save(name, sheet)
  manifest[name] = {
    ...manifest[name],
    ...extra,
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

function blueBox(img) {
  let x0 = img.width,
    y0 = img.height,
    x1 = -1,
    y1 = -1
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      const i = at(img, x, y)
      if (img.data[i + 3] > 200 && isKeyBlue(img.data[i], img.data[i + 1], img.data[i + 2])) {
        x0 = Math.min(x0, x)
        y0 = Math.min(y0, y)
        x1 = Math.max(x1, x)
        y1 = Math.max(y1, y)
      }
    }
  }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
}

// Repeats rows from the straight middle of the screen band so the screen reaches the target aspect.
// The marquee, CRT corners and control panel are copied untouched.
function stretchScreen(img, aspect) {
  const screen = blueBox(img)
  const extra = Math.round(screen.w / aspect - screen.h)
  if (extra <= 0) return img
  const from = screen.y + Math.round(screen.h * 0.25)
  const to = screen.y + Math.round(screen.h * 0.75)
  const band = to - from
  const out = { width: img.width, height: img.height + extra, data: Buffer.alloc(img.width * (img.height + extra) * 4) }
  const rowBytes = img.width * 4
  img.data.copy(out.data, 0, 0, from * rowBytes)
  for (let row = 0; row < band + extra; row++) {
    const source = from + Math.floor((row * band) / (band + extra))
    img.data.copy(out.data, (from + row) * rowBytes, source * rowBytes, (source + 1) * rowBytes)
  }
  img.data.copy(out.data, (to + extra) * rowBytes, to * rowBytes)
  return out
}

async function cabinet(prefix, name, aspect) {
  const cab = stretchScreen(await load(prefix), aspect)
  const blue = blueBox(cab)
  keyColor(cab, isKeyBlue)
  const box = bbox(cab)
  const trimmed = crop(cab, box)
  const screen = { x: blue.x - box.x, y: blue.y - box.y, w: blue.w, h: blue.h }

  const panel = { x: 0, y: screen.y + screen.h, w: trimmed.width, h: Math.floor(trimmed.height * 0.22) }
  const holes = darkBlobs(trimmed, panel, 28, 150)
    .filter((blob) => blob.w >= 30 && blob.w <= 120 && blob.w > blob.h * 1.2 && blob.w < blob.h * 3)
    .sort((a, b) => b.area - a.area)
    .slice(0, 4)
    .sort((a, b) => a.x - b.x)
    .map(({ x, y, w, h }) => ({ x, y, w, h }))
  if (holes.length !== 4) throw new Error(`${name}: expected 4 control holes, found ${holes.length}`)

  // The marquee box is the dark recessed panel above the screen; find it as the largest dark blob up there.
  const [slot] = darkBlobs(trimmed, { x: 0, y: 0, w: trimmed.width, h: Math.round(screen.y * 0.66) }, 22, 800).sort(
    (a, b) => b.area - a.area,
  )
  if (!slot) throw new Error(`${name}: marquee box not found`)

  await save(name, trimmed)
  manifest[name] = { ...manifest[name], screen, holes, marqueeSlot: { x: slot.x, y: slot.y, w: slot.w, h: slot.h } }
}

async function marquee() {
  const img = await load('22-')
  await save('marquee', crop(img, bbox(img)))
}

async function controls() {
  await strip('buttons', await load('23-'), 6)
  const joystick = await load('24-')
  floodBackground(joystick)
  await strip('joystick', joystick, 3)
}

const has = (prefix) => files.some((file) => file.startsWith(prefix))

const luma = (img, x, y) => {
  const i = at(img, x, y)
  return 0.3 * img.data[i] + 0.59 * img.data[i + 1] + 0.11 * img.data[i + 2]
}

const ICONS = [
  'games',
  'wallet',
  'chain',
  'nickname',
  'faq',
  'docs',
  'leaderboard',
  'help',
  'history',
  'stats',
  'sound',
  'mute',
  'back',
  'lock',
  'undo',
  'trophy',
  'coin',
  'watch',
]

async function batchTwo() {
  if (has('32-')) {
    const wheel = await load('32-')
    const trimmed = crop(wheel, bbox(wheel))
    await save('wheel', trimmed)
    manifest.wheel.hub = { x: trimmed.width / 2, y: trimmed.height - trimmed.width / 2 }
  }

  if (has('33-')) {
    const pointer = await load('33-')
    const trimmed = crop(pointer, bbox(pointer))
    await save('pointer', trimmed)
    manifest.pointer.pivot = { x: trimmed.width / 2, y: trimmed.height - trimmed.width / 2 }
  }

  if (has('34-')) {
    await strip('tv-head', await load('34-'), 2, 'x', (sheet, { cellW }) => {
      const frame = crop(sheet, { x: 0, y: 0, w: cellW, h: sheet.height })
      const screen = blueBox(frame)
      keyColor(sheet, isKeyBlue)
      return { screen }
    })
  }

  if (has('40-')) {
    const window = await load('40-')
    const blue = blueBox(window)
    keyColor(window, isKeyBlue)
    const box = bbox(window)
    const trimmed = crop(window, box)
    const screen = { x: blue.x - box.x, y: blue.y - box.y, w: blue.w, h: blue.h }
    const below = { x: 0, y: screen.y + screen.h, w: trimmed.width, h: trimmed.height - screen.y - screen.h }
    const [label] = darkBlobs(trimmed, below, 40, 400).sort((a, b) => b.area - a.area)
    await save('game-window', trimmed)
    manifest['game-window'] = { ...manifest['game-window'], screen, label: label && { x: label.x, y: label.y, w: label.w, h: label.h } }
  }

  if (has('41-')) {
    const tape = await load('41-')
    await save('locked-tape', crop(tape, bbox(tape, 128)))
  }

  if (has('42-')) await strip('play-button', await load('42-'), 2, 'y')

  if (has('43-')) {
    const panel = await load('43-')
    const trimmed = crop(panel, bbox(panel))
    const mid = Math.floor(trimmed.height / 2)
    let border = 0
    while (border < trimmed.width / 4 && luma(trimmed, border, mid) < 60) border++
    while (border < trimmed.width / 4 && !(luma(trimmed, border, mid) < 30 && luma(trimmed, border + 3, mid) < 30)) border++
    await save('panel', trimmed)
    manifest.panel.border = border
  }

  if (has('44-')) {
    const sheet = await load('44-')
    const rows = runs(sheet, 'y', 3)
    const names = []
    for (const [r, row] of rows.entries()) {
      const band = crop(sheet, { x: 0, y: row.start, w: sheet.width, h: row.end - row.start + 1 })
      for (const [c, col] of runs(band, 'x', 6).entries()) {
        const cell = crop(band, { x: col.start, y: 0, w: col.end - col.start + 1, h: band.height })
        const box = bbox(cell)
        const side = Math.max(box.w, box.h)
        const square = { width: side, height: side, data: Buffer.alloc(side * side * 4) }
        const ox = Math.floor((side - box.w) / 2)
        const oy = Math.floor((side - box.h) / 2)
        for (let y = 0; y < box.h; y++) {
          cell.data.copy(square.data, ((oy + y) * side + ox) * 4, at(cell, box.x, box.y + y), at(cell, box.x + box.w, box.y + y))
        }
        const name = ICONS[r * 6 + c]
        await toSharp(square)
          .resize(64, 64, { kernel: 'nearest' })
          .webp({ lossless: true })
          .toFile(path.join(OUT, `icon-${name}.webp`))
        names.push(name)
      }
    }
    manifest.icons = names
  }

  for (const [prefix, name] of [
    ['50-', 'cover-letspin'],
    ['51-', 'cover-flipside'],
    ['52-', 'cover-overdrive'],
  ]) {
    if (!has(prefix)) continue
    await sharp(find(prefix))
      .resize(640, 640)
      .webp({ quality: 82 })
      .toFile(path.join(OUT, `${name}.webp`))
    manifest[name] = { w: 640, h: 640 }
  }
}

// Generated JPEGs keep a pale fringe after the flood fill; clear near-white pixels that touch transparency.
function clearFringe(img, passes = 2) {
  const { width, height, data } = img
  for (let pass = 0; pass < passes; pass++) {
    const clear = []
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = at(img, x, y)
        if (data[i + 3] === 0 || Math.min(data[i], data[i + 1], data[i + 2]) < 200) continue
        if ([i - 4, i + 4, i - width * 4, i + width * 4].some((n) => data[n + 3] === 0)) clear.push(i)
      }
    }
    for (const i of clear) data[i + 3] = 0
  }
}

// Two poses side by side; split at the emptiest column near the middle so stray sparkles can't merge them.
function splitPair(img) {
  let best = Math.floor(img.width / 2)
  let bestCount = Infinity
  for (let x = Math.floor(img.width * 0.35); x < img.width * 0.65; x++) {
    let count = 0
    for (let y = 0; y < img.height; y++) if (img.data[at(img, x, y) + 3] >= 24) count++
    if (count < bestCount) {
      bestCount = count
      best = x
    }
  }
  return [crop(img, { x: 0, y: 0, w: best, h: img.height }), crop(img, { x: best, y: 0, w: img.width - best, h: img.height })]
}

const CHARACTER_HEIGHT = 256

async function characters() {
  const sources = files
    .map((file) => file.match(/^6(\d)-([a-z]+)-(idle|win)\./))
    .filter(Boolean)
    .map(([file, id, name, pose]) => ({ file, id: Number(id), name, pose }))
  const roster = []

  for (const id of [...new Set(sources.map((source) => source.id))].sort()) {
    const poses = {}
    for (const pose of ['idle', 'win']) {
      const source = sources.find((candidate) => candidate.id === id && candidate.pose === pose)
      if (!source) throw new Error(`Character ${id} is missing its ${pose} image`)
      const img = await load(source.file.slice(0, 3) + source.name + '-' + pose)
      if (img.data[3] > 0) {
        floodBackground(img, 60)
        clearFringe(img)
      }
      const frames = splitPair(img).map((half) => crop(half, bbox(half, 64)))
      poses[pose] = { name: source.name, frames }
    }

    const scale = CHARACTER_HEIGHT / Math.max(...poses.idle.frames.map((frame) => frame.height))
    const entry = { id, name: poses.idle.name }
    for (const pose of ['idle', 'win']) {
      const frames = poses[pose].frames
      const cellW = Math.max(...frames.map((frame) => frame.width))
      const cellH = Math.max(...frames.map((frame) => frame.height))
      const sheet = { width: cellW * 2, height: cellH, data: Buffer.alloc(cellW * 2 * cellH * 4) }
      frames.forEach((frame, i) => {
        const ox = i * cellW + Math.floor((cellW - frame.width) / 2)
        const oy = cellH - frame.height
        for (let row = 0; row < frame.height; row++) {
          frame.data.copy(sheet.data, ((oy + row) * sheet.width + ox) * 4, at(frame, 0, row), at(frame, frame.width, row))
        }
      })
      const frameW = Math.round(cellW * scale)
      const frameH = Math.round(cellH * scale)
      await toSharp(sheet)
        .resize(frameW * 2, frameH, { kernel: 'lanczos3' })
        .webp({ quality: 88, alphaQuality: 100 })
        .toFile(path.join(OUT, `char-${entry.name}-${pose}.webp`))
      entry[pose] = { frameW, frameH }
    }

    const first = poses.idle.frames[0]
    const top = Math.floor(first.height * 0.32)
    let sum = 0
    let count = 0
    for (let y = 0; y < top; y++) {
      for (let x = 0; x < first.width; x++) {
        if (first.data[at(first, x, y) + 3] >= 64) {
          sum += x
          count++
        }
      }
    }
    const side = Math.min(first.width, Math.round(first.height * 0.42))
    const left = Math.max(0, Math.min(first.width - side, Math.round(sum / count - side / 2)))
    await toSharp(crop(first, { x: left, y: 0, w: side, h: side }))
      .resize(96, 96, { kernel: 'lanczos3' })
      .webp({ quality: 90, alphaQuality: 100 })
      .toFile(path.join(OUT, `avatar-${entry.name}.webp`))
    roster.push(entry)
  }

  manifest.characters = roster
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
await cabinet('20-', 'cabinet-desktop', 0.74)
await cabinet('21-', 'cabinet-mobile', 0.74)
await marquee()
await controls()
await screenParts()
await batchTwo()
await characters()

writeFileSync(path.join(OUT, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
console.log(JSON.stringify(manifest, null, 2))

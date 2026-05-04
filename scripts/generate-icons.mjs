import { writeFileSync, mkdirSync } from 'fs'
import { deflateSync } from 'zlib'

const CRC_TABLE = new Uint32Array(256)
for (let i = 0; i < 256; i++) {
  let c = i
  for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
  CRC_TABLE[i] = c
}
function crc32(buf) {
  let crc = 0xFFFFFFFF
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xFF] ^ (crc >>> 8)
  return (crc ^ 0xFFFFFFFF) >>> 0
}
function pngChunk(type, data) {
  const t = Buffer.from(type, 'ascii'), d = Buffer.from(data)
  const len = Buffer.alloc(4); len.writeUInt32BE(d.length)
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, d])))
  return Buffer.concat([len, t, d, crc])
}

function createIcon(size) {
  const w = size, h = size
  const px = new Uint8Array(w * h * 4)

  function setPixel(x, y, r, g, b, a = 255) {
    if (x < 0 || x >= w || y < 0 || y >= h) return
    const i = (y * w + x) * 4
    const fa = a / 255
    px[i]   = Math.round(px[i]   * (1 - fa) + r * fa)
    px[i+1] = Math.round(px[i+1] * (1 - fa) + g * fa)
    px[i+2] = Math.round(px[i+2] * (1 - fa) + b * fa)
    px[i+3] = 255
  }
  function fillRect(x1, y1, x2, y2, r, g, b) {
    for (let y = Math.max(0,y1); y <= Math.min(h-1,y2); y++)
      for (let x = Math.max(0,x1); x <= Math.min(w-1,x2); x++)
        setPixel(x, y, r, g, b)
  }
  function drawLine(x0, y0, x1, y1, r, g, b, thick) {
    const dx = Math.abs(x1-x0), dy = Math.abs(y1-y0)
    let sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy
    const half = Math.floor(thick / 2)
    for (;;) {
      for (let ty = -half; ty <= half; ty++)
        for (let tx = -half; tx <= half; tx++)
          setPixel(x0+tx, y0+ty, r, g, b)
      if (x0 === x1 && y0 === y1) break
      const e2 = 2 * err
      if (e2 > -dy) { err -= dy; x0 += sx }
      if (e2 <  dx) { err += dx; y0 += sy }
    }
  }
  function fillCircle(cx, cy, radius, r, g, b) {
    for (let dy = -radius; dy <= radius; dy++)
      for (let dx = -radius; dx <= radius; dx++)
        if (dx*dx + dy*dy <= radius*radius) setPixel(cx+dx, cy+dy, r, g, b)
  }
  // Rounded rect helper (approximate with filled rect + corner circles)
  function roundedRect(x1, y1, x2, y2, rx, r, g, b) {
    fillRect(x1+rx, y1, x2-rx, y2, r, g, b)
    fillRect(x1, y1+rx, x2, y2-rx, r, g, b)
    fillCircle(x1+rx, y1+rx, rx, r, g, b)
    fillCircle(x2-rx, y1+rx, rx, r, g, b)
    fillCircle(x1+rx, y2-rx, rx, r, g, b)
    fillCircle(x2-rx, y2-rx, rx, r, g, b)
  }

  const s = size / 512

  // Background
  fillRect(0, 0, w-1, h-1, 10, 14, 26)

  // Outer card
  roundedRect(30*s|0, 30*s|0, (w-30*s)|0, (h-30*s)|0, 50*s|0, 17, 24, 39)

  // Chart bars (blue, varying heights)
  const baseY = 420*s|0
  const barW  = 52*s|0
  const bars  = [
    { x: 90*s|0,  bh: 155*s|0 },
    { x: 165*s|0, bh: 230*s|0 },
    { x: 240*s|0, bh: 290*s|0 },
    { x: 315*s|0, bh: 200*s|0 },
    { x: 390*s|0, bh: 260*s|0 },
  ]
  for (const bar of bars)
    fillRect(bar.x, baseY - bar.bh, bar.x + barW, baseY, 59, 130, 246)

  // Trend line (green) — through the tops of bars
  const pts = bars.map(b => ({ x: (b.x + barW/2)|0, y: (baseY - b.bh - 18*s)|0 }))
  const thick = Math.max(3, 7*s|0)
  for (let i = 0; i < pts.length - 1; i++)
    drawLine(pts[i].x, pts[i].y, pts[i+1].x, pts[i+1].y, 16, 185, 129, thick)

  // Dots on line
  const dotR = Math.max(5, 11*s|0)
  for (const pt of pts) fillCircle(pt.x, pt.y, dotR, 16, 185, 129)

  // Accent dot top-right (live indicator)
  fillCircle((w - 70*s)|0, 70*s|0, 14*s|0, 16, 185, 129)

  // Build PNG bytes
  const sig  = Buffer.from([137,80,78,71,13,10,26,10])
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w,0); ihdr.writeUInt32BE(h,4)
  ihdr[8]=8; ihdr[9]=6 // 8-bit RGBA

  const raw = Buffer.alloc(h * (1 + w*4))
  for (let y = 0; y < h; y++) {
    raw[y*(1+w*4)] = 0
    for (let x = 0; x < w; x++) {
      const src = (y*w+x)*4, dst = y*(1+w*4)+1+x*4
      raw[dst]=px[src]; raw[dst+1]=px[src+1]; raw[dst+2]=px[src+2]; raw[dst+3]=px[src+3]
    }
  }

  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', deflateSync(raw, { level: 6 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync('public/icons', { recursive: true })
writeFileSync('public/icons/icon-192.png', createIcon(192))
writeFileSync('public/icons/icon-512.png', createIcon(512))
console.log('PWA icons generated: icon-192.png and icon-512.png')

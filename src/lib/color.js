import { useEffect, useState } from 'react'
import { COLOR_NAMES } from '../data/content.js'
import { clamp01 as cl, smooth as sm, img } from './utils.js'

const hex2rgb = (h) => {
  h = h.replace('#', '')
  if (h.length === 3) h = [...h].map((c) => c + c).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Hex rangga eng yaqin o'zbekcha rang nomi. */
export function colorName(hex) {
  const a = hex2rgb(hex)
  let best = ''
  let d = 1e9
  COLOR_NAMES.forEach(([name, x]) => {
    const b = hex2rgb(x)
    const e = (a[0] - b[0]) ** 2 * 0.3 + (a[1] - b[1]) ** 2 * 0.59 + (a[2] - b[2]) ** 2 * 0.11
    if (e < d) {
      d = e
      best = name
    }
  })
  return best
}

function rgb2hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2
  let h = 0, s = 0
  if (mx !== mn) {
    const d = mx - mn
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn)
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  return [h, s, l]
}

function hsl2rgb(h, s, l) {
  if (!s) {
    const v = l * 255
    return [v, v, v]
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const f = (t) => {
    t = (((t % 360) + 360) % 360) / 360
    return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p)
  }
  return [f(h + 120), f(h), f(h - 120)]
}

const cache = {}
const jobs = {}

/** Mahsulotning `c`-rangdagi rasmi tayyor bo'lsa, uning manzili; aks holda asl rasm. */
export const imageFor = (p, c) => (c && cache[p.img + c]) || img(p.img)

/**
 * Mahsulot rasmini brauzerda canvas orqali tanlangan rangga bo'yaydi.
 * Faqat asl rangga (col[0]) yaqin piksellar o'zgaradi — soya va tekstura saqlanadi.
 */
export function recolor(p, c) {
  const key = p.img + c
  if (cache[key]) return Promise.resolve(cache[key])
  if (jobs[key]) return jobs[key]
  const job = new Promise((resolve) => {
    const im = new Image()
    im.onload = () => {
      const W = Math.min(im.naturalWidth, 900)
      const H = Math.round((im.naturalHeight * W) / im.naturalWidth)
      const cv = document.createElement('canvas')
      cv.width = W
      cv.height = H
      const x = cv.getContext('2d', { willReadFrequently: true })
      x.drawImage(im, 0, 0, W, H)
      let data
      try {
        data = x.getImageData(0, 0, W, H)
      } catch {
        resolve(img(p.img))
        return
      }
      const d = data.data
      const O = rgb2hsl(...hex2rgb(p.col[0]))
      const T = rgb2hsl(...hex2rgb(p.col[c]))
      const chrom = O[1] > 0.2 && O[2] > 0.1 && O[2] < 0.9
      const dl = T[2] - O[2]
      const Z = p.z
      const row = W * 4
      for (let i = 0; i < d.length; i += 4) {
        const [h, s, l] = rgb2hsl(d[i], d[i + 1], d[i + 2])
        let w
        if (chrom) {
          let dh = Math.abs(h - O[0])
          dh = Math.min(dh, 360 - dh)
          w = sm(1 - (dh - 16) / 26) * sm((s - 0.1) / 0.16) * sm(1 - (Math.abs(l - O[2]) - 0.18) / 0.3) *
            (p.sk ? sm(1 - (Math.abs(s - O[1]) - 0.18) / 0.22) : 1)
        } else {
          w = sm(1 - (Math.abs(l - O[2]) - 0.1) / 0.18) * sm(1 - (s - 0.14) / 0.18)
        }
        if (Z && w > 0.01) {
          const y = ((i / row) | 0) / H
          w *= sm((y - Z[0]) / 0.05) * sm((Z[1] - y) / 0.05)
        }
        if (w < 0.01) continue
        const ns = chrom ? cl(s * (T[1] / O[1])) : cl(T[1] * (0.75 + 0.25 * sm(1 - Math.abs(l - O[2]) / 0.3)))
        const nl = cl(l + dl * (dl > 0 ? (1 - l) / (1 - O[2] + 0.001) : l / (O[2] + 0.001)))
        const [r, g, b] = hsl2rgb(T[0], ns, nl)
        d[i] += (r - d[i]) * w
        d[i + 1] += (g - d[i + 1]) * w
        d[i + 2] += (b - d[i + 2]) * w
      }
      x.putImageData(data, 0, 0)
      cv.toBlob((b) => {
        const url = b ? URL.createObjectURL(b) : img(p.img)
        cache[key] = url
        delete jobs[key]
        resolve(url)
      }, 'image/jpeg', 0.88)
    }
    im.onerror = () => resolve(img(p.img))
    im.src = img(p.img)
  })
  jobs[key] = job
  return job
}

/**
 * Tanlangan rangdagi rasm manzilini qaytaradi.
 * `loading` — bo'yash davom etayotganini, `tint` — rang almashganda o'ynaladigan animatsiya kalitini bildiradi.
 */
export function useColoredImage(p, c) {
  const [state, setState] = useState(() => ({ src: imageFor(p, c), loading: false, changed: false }))
  useEffect(() => {
    let alive = true
    if (!c || cache[p.img + c]) {
      setState((s) => (s.src === imageFor(p, c) ? s : { src: imageFor(p, c), loading: false, changed: true }))
      return
    }
    setState((s) => ({ ...s, loading: true }))
    recolor(p, c).then((url) => {
      if (alive) setState({ src: url, loading: false, changed: true })
    })
    return () => {
      alive = false
    }
  }, [p, c])
  return state
}

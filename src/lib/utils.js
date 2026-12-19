export const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
export const FINE = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches

export const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm"
export const img = (name) => `img/${name}.jpg`

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
export const smooth = (x) => {
  x = clamp01(x)
  return x * x * (3 - 2 * x)
}

export const storage = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key)
      return v ? JSON.parse(v) : fallback
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* xotira to'la yoki yopiq — e'tiborsiz qoldiramiz */
    }
  }
}

/** Raqamni 0 dan `to` gacha silliq sanab chiqadi va elementga yozadi. */
export function countTo(el, to, dur, suffix = '') {
  if (!el) return
  if (RM) {
    el.textContent = to + suffix
    return
  }
  const t0 = performance.now()
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur)
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))) + suffix
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

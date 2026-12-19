import { useEffect, useRef, useState } from 'react'
import { countTo } from './utils.js'

/* ---------- bitta umumiy rAF sikli ---------- */
const frameFns = new Set()
let running = false
function tick() {
  frameFns.forEach((fn) => fn())
  requestAnimationFrame(tick)
}
/** Har kadrda chaqiriladigan funksiyani ro'yxatga oladi; o'chirish funksiyasini qaytaradi. */
export function onFrame(fn) {
  frameFns.add(fn)
  if (!running) {
    running = true
    requestAnimationFrame(tick)
  }
  return () => frameFns.delete(fn)
}
export function useFrame(fn) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => onFrame(() => ref.current()), [])
}

/* ---------- ekranga kirganda paydo bo'lish ---------- */
const handlers = new WeakMap()
let io = null
function getIO() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const h = handlers.get(e.target)
          io.unobserve(e.target)
          handlers.delete(e.target)
          h && h(e.target)
        }),
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    )
  }
  return io
}
export function observe(el, handler) {
  if (!el) return
  handlers.set(el, handler)
  getIO().observe(el)
}

/** Statik elementlar uchun: ko'ringanda `in` klassini qo'shadi, hisoblagich va chiziqlarni ishga tushiradi. */
export function revealStatic(el) {
  observe(el, (t) => {
    t.classList.add('in')
    if (t.dataset.count) countTo(t, +t.dataset.count, 1800)
    t.querySelectorAll('[data-count]').forEach((c) => countTo(c, +c.dataset.count, 1800))
    t.querySelectorAll('.tr i[data-w]').forEach((i) => (i.style.width = i.dataset.w + '%'))
  })
}

/** Dinamik elementlar uchun: ko'ringanini React holati sifatida qaytaradi. */
export function useInView(initial = false) {
  const ref = useRef(null)
  const [inView, setInView] = useState(initial)
  useEffect(() => {
    if (inView) return
    observe(ref.current, () => setInView(true))
  }, [inView])
  return [ref, inView]
}

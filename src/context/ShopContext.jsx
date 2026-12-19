import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { byId } from '../data/products.js'
import { colorName, imageFor } from '../lib/color.js'
import { RM, img, storage } from '../lib/utils.js'

const ShopContext = createContext(null)
export const useShop = () => useContext(ShopContext)

export function ShopProvider({ children }) {
  /* ---------- savatcha va sevimlilar ---------- */
  const [cart, setCart] = useState(() => storage.get('arven-cart', []).filter((x) => byId(x.id)))
  const [wish, setWish] = useState(() => new Set(storage.get('arven-wish', []).filter(byId)))
  useEffect(() => storage.set('arven-cart', cart), [cart])
  useEffect(() => storage.set('arven-wish', [...wish]), [wish])

  /* ---------- do'kon filtri ---------- */
  const [filter, setFilterState] = useState('all')
  const [sortBy, setSortBy] = useState('new')

  /* ---------- qatlamlar: savatcha, qidiruv, mahsulot oynasi ---------- */
  const [layer, setLayer] = useState(null) // 'cart' | 'search' | 'modal'
  const [quick, setQuick] = useState(null) // { id, color }
  const [menuOpen, setMenuOpen] = useState(false)
  const lastFocus = useRef(null)
  const layerRef = useRef(null)
  layerRef.current = layer

  /* ---------- o'lchamlar jadvali ---------- */
  const [sizeTab, setSizeTab] = useState('w')

  /* ---------- bildirishnoma ---------- */
  const [toastState, setToastState] = useState({ on: false, content: null })
  const toastTimer = useRef(0)
  const toast = useCallback((content) => {
    setToastState({ on: true, content })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastState((t) => ({ ...t, on: false })), 2800)
  }, [])

  const [ready, setReady] = useState(false)

  const openLayer = useCallback((name) => {
    lastFocus.current = document.activeElement
    setLayer(name)
  }, [])
  const closeLayer = useCallback((silent) => {
    if (!layerRef.current) return
    setLayer(null)
    if (!silent && lastFocus.current) lastFocus.current.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.body.classList.toggle('lock', !!layer || menuOpen)
  }, [layer, menuOpen])

  const openQuick = useCallback((id, color = 0) => {
    if (!byId(id)) return
    setQuick({ id, color, key: Date.now() })
    openLayer('modal')
  }, [openLayer])

  const setFilter = useCallback((k, scroll) => {
    setFilterState(k)
    if (scroll) document.getElementById('dokon')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })
  }, [])

  const toggleWish = useCallback((id) => {
    setWish((w) => {
      const n = new Set(w)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }, [])

  const bumpCart = useCallback(() => {
    const b = document.getElementById('openCart')
    if (!b) return
    b.classList.remove('bump')
    void b.offsetWidth
    b.classList.add('bump')
  }, [])

  /** Mahsulot rasmini savatcha belgisigacha "uchiradi". */
  const fly = useCallback((from, p) => {
    if (RM || !from) return bumpCart()
    const r = from.getBoundingClientRect()
    const t = document.getElementById('openCart').getBoundingClientRect()
    const im = document.createElement('img')
    im.src = img(p.img)
    im.className = 'fly'
    Object.assign(im.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' })
    document.body.appendChild(im)
    const dx = t.left + t.width / 2 - (r.left + r.width / 2)
    const dy = t.top + t.height / 2 - (r.top + r.height / 2)
    const a = im.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '6px' },
        { transform: `translate(${dx * 0.6}px,${dy - 120}px) scale(.45)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: 0.3, borderRadius: '50%' }
      ],
      { duration: 950, easing: 'cubic-bezier(.5,0,.3,1)' }
    )
    a.onfinish = () => {
      im.remove()
      bumpCart()
    }
  }, [bumpCart])

  const addToCart = useCallback((id, size, qty, fromEl, color = 0) => {
    const p = byId(id)
    setCart((cart) => {
      const i = cart.findIndex((x) => x.id === id && x.s === size && (x.c | 0) === color)
      if (i < 0) return [...cart, { id, s: size, q: qty, c: color }]
      return cart.map((x, j) => (j === i ? { ...x, q: x.q + qty } : x))
    })
    fly(fromEl, p)
    toast(
      <>
        <img src={imageFor(p, color)} alt="" />
        <div><b>Savatchaga qo'shildi</b>{p.n} · {size} · {colorName(p.col[color])}</div>
      </>
    )
  }, [fly, toast])

  const changeQty = useCallback((index, delta) => {
    setCart((cart) => cart.map((x, i) => (i === index ? { ...x, q: x.q + delta } : x)).filter((x) => x.q > 0))
  }, [])
  const removeItem = useCallback((index) => setCart((cart) => cart.filter((_, i) => i !== index)), [])

  /* ---------- klaviatura ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeLayer()
        setMenuOpen(false)
      }
      if (e.key === '/' && !layerRef.current && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault()
        openLayer('search')
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [closeLayer, openLayer])

  const value = useMemo(() => ({
    cart, wish, filter, sortBy, layer, quick, menuOpen, sizeTab, toastState, ready, layerRef,
    setSortBy, setFilter, toggleWish, addToCart, changeQty, removeItem, openLayer, closeLayer,
    openQuick, setMenuOpen, setSizeTab, toast, setReady
  }), [cart, wish, filter, sortBy, layer, quick, menuOpen, sizeTab, toastState, ready,
    setFilter, toggleWish, addToCart, changeQty, removeItem, openLayer, closeLayer, openQuick, toast])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

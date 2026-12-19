import { useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS, TABS } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { colorName, useColoredImage } from '../lib/color.js'
import { useInView } from '../lib/motion.js'
import { RM, fmt } from '../lib/utils.js'
import { Heart } from './Icons.jsx'

function ProductCard({ p, index, instant, leaving }) {
  const { wish, toggleWish, addToCart, openQuick } = useShop()
  const [color, setColor] = useState(0)
  const { src, loading, changed } = useColoredImage(p, color)
  const [ref, seen] = useInView(false)
  const [shown, setShown] = useState(false)
  const imgRef = useRef(null)

  // Filtr almashganda yangi kartochkalar darhol paydo bo'ladi, birinchi ochilishda esa ekranga kirganda.
  useEffect(() => {
    if (!instant) return
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [instant])

  const liked = wish.has(p.id)
  return (
    <article
      ref={ref}
      className={'card rv' + (seen || shown ? ' in' : '') + (leaving ? ' leave' : '')}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="ph" onClick={(e) => { if (!e.target.closest('.qa')) openQuick(p.id, color) }}>
        <img
          ref={imgRef}
          key={src}
          src={src}
          alt={p.n}
          loading="lazy"
          className={changed ? 'tint' : undefined}
          style={loading ? { opacity: 0.55 } : undefined}
        />
        {p.b && <span className={'tag' + (p.hot ? ' hot' : '')}>{p.b}</span>}
        <button
          className={'heart' + (liked ? ' on' : '')}
          aria-label="Sevimlilarga qo'shish"
          aria-pressed={liked}
          onClick={(e) => { e.stopPropagation(); toggleWish(p.id) }}
        >
          <Heart />
        </button>
        <div className="qa">
          <p>Tez qo'shish — o'lchamni tanlang</p>
          <div className="qs">
            {p.sz.map((s) => (
              <button
                key={s}
                disabled={p.out.includes(s)}
                onClick={(e) => { e.stopPropagation(); addToCart(p.id, s, 1, imgRef.current, color) }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="meta"><h3>{p.n}</h3><span className="pr">{fmt(p.p)}</span></div>
      <p className="mat">{p.m}</p>
      <div className="dots">
        {p.col.map((c, i) => (
          <button
            key={c + i}
            className={'dot' + (i === color ? ' on' : '')}
            style={{ background: c }}
            aria-label={`Rang: ${colorName(c)}`}
            title={colorName(c)}
            onClick={(e) => { e.stopPropagation(); setColor(i) }}
          />
        ))}
      </div>
    </article>
  )
}

export default function Shop() {
  const { filter, setFilter, sortBy, setSortBy, wish } = useShop()

  const list = useMemo(() => {
    const a = PRODUCTS.filter((p) => filter === 'all' || (filter === 'wish' ? wish.has(p.id) : p.c === filter))
    if (sortBy === 'lo') a.sort((x, y) => x.p - y.p)
    else if (sortBy === 'hi') a.sort((x, y) => y.p - x.p)
    else if (sortBy === 'az') a.sort((x, y) => x.n.localeCompare(y.n))
    else a.sort((x, y) => x.o - y.o)
    return a
  }, [filter, sortBy, wish])

  // Ro'yxat almashganda eski kartochkalar so'nib, yangilari paydo bo'ladi.
  const [shown, setShown] = useState({ list, gen: 0 })
  const [leaving, setLeaving] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setLeaving(true)
    const t = setTimeout(() => {
      setShown((s) => ({ list, gen: s.gen + 1 }))
      setLeaving(false)
    }, RM ? 0 : 380)
    return () => clearTimeout(t)
  }, [list])

  const counts = (k) => (k === 'all' ? PRODUCTS.length : k === 'wish' ? wish.size : PRODUCTS.filter((p) => p.c === k).length)

  return (
    <section className="shop" id="dokon">
      <div className="wrap">
        <div className="shead">
          <div>
            <div className="kick rv">Do'kon</div>
            <h2><span className="ln"><span>Yangi <em>kelganlar</em></span></span></h2>
          </div>
          <p className="lead rv">Kartochka ustiga olib boring — o'lchamni tanlab, darhol savatchaga qo'shing. Batafsil ko'rish uchun rasmni bosing.</p>
        </div>
        <div className="fbar">
          <div className="tabs" role="tablist">
            {TABS.map(([k, label]) => (
              <button key={k} className={'tab' + (filter === k ? ' on' : '')} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}>
                {label}<sup>{counts(k)}</sup>
              </button>
            ))}
          </div>
          <div className="sel">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Saralash">
              <option value="new">Avval yangilari</option>
              <option value="lo">Narx: arzonidan</option>
              <option value="hi">Narx: qimmatidan</option>
              <option value="az">Nomi bo'yicha</option>
            </select>
          </div>
        </div>
        <div className="grid">
          {shown.list.length ? (
            shown.list.map((p, i) => (
              <ProductCard key={`${shown.gen}-${p.id}`} p={p} index={i} instant={shown.gen > 0} leaving={leaving} />
            ))
          ) : (
            <div className="empty">
              {filter === 'wish' ? "Sevimlilar ro'yxati hozircha bo'sh. Kartochkadagi yurakchani bosing." : 'Mahsulot topilmadi.'}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

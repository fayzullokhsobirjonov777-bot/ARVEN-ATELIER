import { useEffect, useRef, useState } from 'react'
import { PRODUCTS, CAT_NAMES, byId } from '../data/products.js'
import { SEARCH_SUGGESTIONS } from '../data/content.js'
import { useShop } from '../context/ShopContext.jsx'
import { colorName, useColoredImage } from '../lib/color.js'
import { fmt, img } from '../lib/utils.js'
import { Arrow, Bag, Close, Heart, Search } from './Icons.jsx'

/** Qatlam ochilganda ichidagi birinchi maydon yoki tugmaga fokus beradi. */
function useAutoFocus(open, ref) {
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => ref.current?.querySelector('input,button')?.focus({ preventScroll: true }), 120)
    return () => clearTimeout(t)
  }, [open, ref])
}

/* ---------- savatcha ---------- */
const FREE = 2000000

function CartItem({ x, index }) {
  const { changeQty, removeItem } = useShop()
  const p = byId(x.id)
  const c = x.c | 0
  const { src } = useColoredImage(p, c)
  const col = p.col[c] || p.col[0]
  return (
    <div className="it">
      <img src={src} alt="" />
      <div>
        <h4>{p.n}</h4>
        <div className="s">O'lcham: {x.s}<i className="cd" style={{ background: col }} />{colorName(col)}</div>
        <div className="qty">
          <button aria-label="Kamaytirish" onClick={() => changeQty(index, -1)}>−</button>
          <span>{x.q}</span>
          <button aria-label="Ko'paytirish" onClick={() => changeQty(index, 1)}>+</button>
        </div>
      </div>
      <div className="rt">
        <span>{fmt(p.p * x.q)}</span>
        <button className="rm" onClick={() => removeItem(index)}>O'chirish</button>
      </div>
    </div>
  )
}

export function CartDrawer() {
  const { cart, layer, closeLayer, toast } = useShop()
  const open = layer === 'cart'
  const ref = useRef(null)
  useAutoFocus(open, ref)
  const sub = cart.reduce((a, x) => a + byId(x.id).p * x.q, 0)
  const left = Math.max(0, FREE - sub)

  return (
    <aside className={'drawer' + (open ? ' on' : '')} ref={ref} aria-label="Savatcha">
      <div className="dh">
        <h3>Savatcha</h3>
        <button className="ib" aria-label="Yopish" onClick={() => closeLayer()}><Close /></button>
      </div>
      <div className="ship">
        {left
          ? <>Bepul yetkazishgacha yana <b style={{ color: 'var(--ink)' }}>{fmt(left)}</b></>
          : <><b style={{ color: 'var(--ink)' }}>Tabriklaymiz!</b> Yetkazish bepul.</>}
        <div className="tr"><i style={{ width: Math.min(100, (sub / FREE) * 100) + '%' }} /></div>
      </div>
      <div className="items">
        {cart.length ? (
          cart.map((x, i) => <CartItem key={`${x.id}-${x.s}-${x.c | 0}`} x={x} index={i} />)
        ) : (
          <div className="dempty"><Bag />Savatchangiz bo'sh.<br />Kolleksiyadan biror narsa tanlang.</div>
        )}
      </div>
      <div className="df">
        {cart.length > 0 && (
          <>
            <div className="tot"><span>Jami</span><b>{fmt(sub)}</b></div>
            <button
              className="btn fill"
              onClick={() => toast(<div><b>Namunaviy do'kon</b>To'lov tizimi hali ulanmagan — buyurtma yuborilmadi.</div>)}
            >
              Rasmiylashtirish <Arrow />
            </button>
            <small>Namunaviy do'kon: to'lov tizimi ulanmagan.</small>
          </>
        )}
      </div>
    </aside>
  )
}

/* ---------- mahsulot oynasi ---------- */
function QuickBody({ p, startColor }) {
  const { wish, toggleWish, addToCart, closeLayer, toast, setSizeTab } = useShop()
  const [size, setSize] = useState(p.sz.length === 1 ? p.sz[0] : null)
  const [color, setColor] = useState(startColor)
  const [qty, setQty] = useState(1)
  const [shake, setShake] = useState(0)
  const { src, loading, changed } = useColoredImage(p, color)
  const imgRef = useRef(null)
  const isShoe = p.c === 'poyabzal'
  const liked = wish.has(p.id)

  const zoom = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const im = imgRef.current
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`
    im.style.transform = 'scale(1.8)'
  }

  const add = () => {
    if (!size) {
      setShake((s) => s + 1)
      toast(<div><b>O'lchamni tanlang</b>Avval o'lchamni belgilang</div>)
      return
    }
    addToCart(p.id, size, qty, imgRef.current, color)
    setTimeout(() => closeLayer(), 250)
  }

  const openGuide = () => {
    closeLayer(true)
    setSizeTab(isShoe ? 's' : p.c === 'erkak' ? 'm' : 'w')
    setTimeout(() => document.getElementById('olchamlar')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  return (
    <>
      <div className="mimg">
        <img
          ref={imgRef}
          key={src}
          src={src}
          alt={p.n}
          className={changed ? 'tint' : undefined}
          style={loading ? { opacity: 0.55 } : undefined}
        />
        <div className="zm" onPointerMove={zoom} onPointerOut={() => { imgRef.current.style.transform = '' }} />
      </div>
      <div className="mbody">
        <button className="ib x" aria-label="Yopish" onClick={() => closeLayer()}><Close /></button>
        <span className="ty">{p.t} · {CAT_NAMES[p.c]}</span>
        <h3>{p.n}</h3>
        <div className="pp">{fmt(p.p)}</div>
        <div className="lbl"><span>Rang: <b className="cname">{colorName(p.col[color])}</b></span><span>{p.col.length} xil</span></div>
        <div className="cols">
          {p.col.map((c, i) => (
            <button key={c + i} className={i === color ? 'on' : ''} style={{ background: c }} aria-label={`Rang: ${colorName(c)}`} title={colorName(c)} onClick={() => setColor(i)} />
          ))}
        </div>
        <div className="lbl">
          <span>O'lcham{isShoe ? ' (EU)' : ''}</span>
          {p.sz.length > 1 && <button onClick={openGuide}>O'lchamlar jadvali</button>}
        </div>
        <div className={'szs' + (shake ? ' shake' : '')} key={shake}>
          {p.sz.map((s) => (
            <button key={s} className={size === s ? 'on' : ''} disabled={p.out.includes(s)} title={p.out.includes(s) ? 'Tugagan' : undefined} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className="mbuy">
          <div className="qty" style={{ margin: 0, height: 56 }}>
            <button aria-label="Kamaytirish" style={{ height: 54, width: 40 }} onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button aria-label="Ko'paytirish" style={{ height: 54, width: 40 }} onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
          </div>
          <button className="btn fill" onClick={add}>Savatchaga <Arrow /></button>
          <button className={'ib heart' + (liked ? ' on' : '')} aria-label="Sevimlilarga" aria-pressed={liked} style={{ position: 'static' }} onClick={() => toggleWish(p.id)}>
            <Heart />
          </button>
        </div>
        <div className="acc">
          <details open>
            <summary>Tarkib va parvarish</summary>
            <p>{p.m}. {isShoe ? 'Charm uchun krem bilan oyiga bir marta parvarishlang, qolip bilan saqlang.' : "Faqat kimyoviy tozalash yoki 30° da qo'lda yuvish. Yassi holda quriting."}</p>
          </details>
          <details>
            <summary>Yetkazish va qaytarish</summary>
            <p>Toshkent bo'ylab shu kuni, viloyatlarga 2–3 kun. 14 kun ichida bepul qaytarish yoki almashtirish.</p>
          </details>
          <details>
            <summary>Atelier xizmati</summary>
            <p>Butikda bepul moslashtirish: yeng, shim uzunligi va bel. Odatda 2 ish kuni.</p>
          </details>
        </div>
      </div>
    </>
  )
}

export function QuickView() {
  const { layer, quick, closeLayer } = useShop()
  const open = layer === 'modal'
  const ref = useRef(null)
  useAutoFocus(open, ref)
  const p = quick && byId(quick.id)
  return (
    <div
      className={'modal' + (open ? ' on' : '')}
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Mahsulot"
      onClick={(e) => { if (e.target === e.currentTarget) closeLayer() }}
    >
      <div className="mbox">{p && <QuickBody key={quick.key} p={p} startColor={quick.color} />}</div>
    </div>
  )
}

/* ---------- qidiruv ---------- */
export function SearchOverlay() {
  const { layer, closeLayer, openQuick } = useShop()
  const open = layer === 'search'
  const [q, setQ] = useState('')
  const ref = useRef(null)
  useAutoFocus(open, ref)
  const term = q.trim().toLowerCase()
  const results = term
    ? PRODUCTS.filter((p) => (p.n + ' ' + p.m + ' ' + p.t + ' ' + p.c).toLowerCase().includes(term))
    : PRODUCTS.filter((p) => p.b).slice(0, 8)

  return (
    <div id="search" className={open ? 'on' : ''} ref={ref} role="dialog" aria-label="Qidiruv">
      <button className="ib x" aria-label="Yopish" onClick={() => closeLayer()}><Close /></button>
      <div className="sf">
        <Search />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nima qidiryapsiz?" aria-label="Qidiruv so'zi" autoComplete="off" />
      </div>
      <div className="sug">
        {SEARCH_SUGGESTIONS.map((s) => <button key={s} onClick={() => setQ(s)}>{s}</button>)}
      </div>
      <div id="sres">
        {results.length ? (
          results.map((p, i) => (
            <button key={term + p.id} style={{ animationDelay: `${i * 40}ms` }} onClick={() => openQuick(p.id)}>
              <img src={img(p.img)} alt="" loading="lazy" />
              <b>{p.n}</b>
              <span>{fmt(p.p)}</span>
            </button>
          ))
        ) : (
          <p style={{ color: 'var(--mute)' }}>“{q.trim()}” bo'yicha hech narsa topilmadi.</p>
        )}
      </div>
    </div>
  )
}

/* ---------- fon pardasi va bildirishnoma ---------- */
export function Backdrop() {
  const { layer, closeLayer } = useShop()
  return <div className={'ov' + (layer && layer !== 'search' ? ' on' : '')} onClick={() => closeLayer()} />
}

export function Toast() {
  const { toastState } = useShop()
  return <div id="toast" className={toastState.on ? 'on' : ''} role="status">{toastState.content}</div>
}

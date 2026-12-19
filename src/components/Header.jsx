import { useShop } from '../context/ShopContext.jsx'
import { Bag, Close, Heart, Search } from './Icons.jsx'

export const NAV = [
  ['#kolleksiya', 'Kolleksiya'],
  ['#dokon', "Do'kon"],
  ['#atelier', 'Atelier'],
  ['#materiallar', 'Materiallar'],
  ['#olchamlar', "O'lchamlar"],
  ['#lookbook', 'Lookbook']
]

export default function Header() {
  const { cart, wish, openLayer, setFilter, setMenuOpen, menuOpen } = useShop()
  const count = cart.reduce((a, x) => a + x.q, 0)

  return (
    <>
      <div id="prog" />
      <header id="hdr">
        <div className="wrap hbar">
          <a href="#top" className="logo">ARVEN <small>Atelier</small></a>
          <nav className="main" aria-label="Asosiy">
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="icons">
            <button className="ib" id="openSearch" aria-label="Qidirish" onClick={() => openLayer('search')}><Search /></button>
            <button className="ib" id="openWish" aria-label="Sevimlilar" onClick={() => setFilter('wish', true)}>
              <Heart /><span className={'cnt' + (wish.size ? ' on' : '')}>{wish.size}</span>
            </button>
            <button className="ib" id="openCart" aria-label="Savatcha" onClick={() => openLayer('cart')}>
              <Bag /><span className={'cnt' + (count ? ' on' : '')}>{count}</span>
            </button>
            <button className="ib burger" aria-label="Menyu" onClick={() => setMenuOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M4 9h16M4 15h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className={menuOpen ? 'open' : ''} role="dialog" aria-label="Menyu">
        <button className="ib x" aria-label="Yopish" onClick={() => setMenuOpen(false)}><Close /></button>
        {NAV.map(([href, label], i) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            <span style={menuOpen ? { transitionDelay: `${0.25 + i * 0.06}s` } : undefined}>{label}</span>
          </a>
        ))}
      </div>
    </>
  )
}

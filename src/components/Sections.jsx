import { useState } from 'react'
import { MARQUEE_1, MARQUEE_2, STEPS } from '../data/content.js'
import { useShop } from '../context/ShopContext.jsx'
import { Arrow } from './Icons.jsx'

/* ---------- yuguruvchi qator ---------- */
export function Marquee({ second }) {
  const items = second ? MARQUEE_2 : MARQUEE_1
  const all = [...items, ...items, ...items, ...items]
  return (
    <div className={'mq skew' + (second ? ' rev' : '')} aria-hidden="true">
      <div className="t">
        {all.map((t, i) => <span key={i}>{second ? <em>{t}</em> : t}</span>)}
      </div>
    </div>
  )
}

/* ---------- kolleksiyalar ---------- */
const CATS = [
  ['ayol', 'w-trench', 'Ayollar kolleksiyasi', 'Ayollar', 'Palto, trikotaj, kurtka'],
  ['erkak', 'm-navy', 'Erkaklar kolleksiyasi', 'Erkaklar', 'Kostyum, charm, trikotaj'],
  ['poyabzal', 's-chelsea', 'Poyabzallar', 'Poyabzal', "Qo'lda tikilgan"],
  ['aksessuar', 'boutique', 'Aksessuarlar va butik', 'Aksessuarlar', "Sumka, soat, kamar, ro'mol"]
]

export function Categories() {
  const { setFilter } = useShop()
  return (
    <section className="cats" id="kolleksiya">
      <div className="wrap">
        <div className="shead">
          <div>
            <div className="kick rv">Kolleksiyalar</div>
            <h2><span className="ln"><span>To'rt olam,</span></span><span className="ln"><span><em>bitta</em> did</span></span></h2>
          </div>
          <p className="lead rv">Har bir bo'lim alohida usta qo'lida yaratiladi: kostyumlar — bichuvchida, poyabzal — charm ustaxonasida.</p>
        </div>
        <div className="cgrid">
          {CATS.map(([f, im, alt, title, sub]) => (
            <a key={f} href="#dokon" className="cat ri tilt" onClick={(e) => { e.preventDefault(); setFilter(f, true) }}>
              <img src={`img/${im}.jpg`} alt={alt} loading="lazy" />
              <div className="cap">
                <div><h3>{title}</h3><span>{sub}</span></div>
                <i className="arr"><Arrow /></i>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- atelier ---------- */
export function Atelier() {
  return (
    <section className="atel" id="atelier">
      <div className="wrap agrid">
        <div className="apic ri"><img src="img/editorial.jpg" alt="Atelyedagi tayyor kiyimlar" loading="lazy" data-speed="-0.08" /></div>
        <div>
          <div className="kick rv">Atelier</div>
          <h2><span className="ln"><span>Bir palto.</span></span><span className="ln"><span><em>Ellik to'rt</em> soat.</span></span></h2>
          <div className="big-n rv"><span data-count="54">0</span><small>soat qo'l mehnati</small></div>
          <p className="lead rv">Mashina emas — qo'l. Yoqa ichidagi har bir chok, astar va tugma ilgagi ustamiz tomonidan alohida tikiladi. Quyida bitta palto ustidagi vaqt taqsimoti.</p>
          <div className="steps">
            {STEPS.map(([t, h, key]) => (
              <div key={t} className={'step rv' + (key ? ' key' : '')}>
                <div className="row"><b style={{ fontWeight: 500 }}>{t}</b><span>{h} soat</span></div>
                <div className="tr"><i data-w={(h / 32) * 100} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- poyabzal ustaxonasi ---------- */
const SPOTS = [
  ['58%', '46%', 'Charm haqida', 'Buzoq charmi', "Italiyada o'simlik usulida oshlangan, qo'lda patinalangan."],
  ['76%', '40%', "To'qa haqida", "Qo'sh to'qa", 'Latun to\'qalar, eskirmaydigan qoplama.'],
  ['66%', '66%', 'Tagcharm haqida', 'Goodyear welt', '360° chok, almashtiriladigan charm tagcharm.']
]

export function Spotlight() {
  const { openQuick } = useShop()
  const [open, setOpen] = useState(-1)
  return (
    <section className="spot" id="poyabzal">
      <img src="img/s-wide.jpg" alt="Qo'lda tikilgan qo'sh monk tufli" loading="lazy" data-speed="0.12" />
      <div className="wrap">
        <div className="kick rv">Poyabzal ustaxonasi</div>
        <h2><span className="ln"><span>Bir umrga</span></span><span className="ln"><span><em>tikilgan</em></span></span></h2>
        <p className="lead rv">Goodyear welt usulida tikilgan tagcharm 10–15 yil xizmat qiladi va qayta almashtiriladi. Nuqtalar ustiga olib boring.</p>
        <div className="rv">
          <button className="btn fill mag" onClick={() => openQuick('s1')}>Monk tuflini ko'rish <Arrow /></button>{' '}
          <a href="#qatlamlar" className="btn line mag" style={{ marginLeft: 8 }}>Qatlamlarini ko'rish</a>
        </div>
      </div>
      {SPOTS.map(([left, top, label, title, text], i) => (
        <button key={title} className={'hs' + (open === i ? ' open' : '')} style={{ left, top }} aria-label={label} onClick={() => setOpen(open === i ? -1 : i)}>
          <span className="tip"><b>{title}</b>{text}</span>
        </button>
      ))}
    </section>
  )
}

/* ---------- xizmatlar ---------- */
export function Services() {
  return (
    <section className="svc">
      <div className="wrap">
        <div className="sv">
          <div className="rv"><svg viewBox="0 0 40 40"><path d="M3 12h21v16H3zM24 18h7l6 6v4H24" /><circle cx="10" cy="30" r="3" /><circle cx="30" cy="30" r="3" /></svg><h3>Bepul yetkazish</h3><p>Toshkent bo'ylab 2 000 000 so'mdan ortiq buyurtmalarga — shu kunning o'zida.</p></div>
          <div className="rv"><svg viewBox="0 0 40 40"><path d="M8 20a12 12 0 1 0 4-9" /><path d="M8 6v6h6" /></svg><h3>14 kun qaytarish</h3><p>Mos kelmasa, yorliqlari bilan 14 kun ichida almashtiring yoki qaytaring.</p></div>
          <div className="rv"><svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="6" /><path d="M8 35c1-8 6-12 12-12s11 4 12 12" /></svg><h3>Shaxsiy stilist</h3><p>Butikda yoki onlayn — kiyim tanlashda bepul maslahat, oldindan yoziling.</p></div>
          <div className="rv"><svg viewBox="0 0 40 40"><path d="M6 34 30 10M24 6l10 10M10 22l8 8" /><circle cx="8" cy="8" r="3" /></svg><h3>Bichib moslash</h3><p>Shim uzunligi, yeng va bel — sotib olingan buyumga bepul moslashtirish.</p></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- obuna ---------- */
export function Newsletter() {
  const [msg, setMsg] = useState('')
  const [email, setEmail] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMsg("Iltimos, to'g'ri elektron pochta manzilini kiriting.")
      return
    }
    setMsg('Rahmat! Bu namunaviy sayt — manzil hech qayerga yuborilmadi.')
    setEmail('')
  }
  return (
    <section className="news">
      <div className="wrap">
        <h2><span className="ln"><span>Yopiq</span></span><span className="ln"><span><em>ko'rsatuvlarga</em></span></span><span className="ln"><span>taklif</span></span></h2>
        <div>
          <p>Yangi kolleksiyalar, yopiq savdo kunlari va atelyedagi kechalar haqida birinchi bo'lib biling.</p>
          <form className="nf" noValidate onSubmit={submit}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Elektron pochta manzilingiz" aria-label="Elektron pochta" autoComplete="email" />
            <button type="submit">Obuna <Arrow /></button>
          </form>
          <div className="nmsg" role="status">{msg}</div>
        </div>
      </div>
    </section>
  )
}

/* ---------- pastki qism ---------- */
export function Footer() {
  const { setFilter } = useShop()
  const shopLink = (f, label) => (
    <li><a href="#dokon" onClick={(e) => { e.preventDefault(); setFilter(f, true) }}>{label}</a></li>
  )
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h4>Butik</h4>
            <p>Toshkent, Mirobod tumani, Amir Temur ko'chasi</p>
            <p>Har kuni 10:00 — 21:00</p>
            <p>+998 71 000 00 00</p>
          </div>
          <div><h4>Do'kon</h4><ul>{shopLink('ayol', 'Ayollar')}{shopLink('erkak', 'Erkaklar')}{shopLink('poyabzal', 'Poyabzal')}{shopLink('aksessuar', 'Aksessuarlar')}</ul></div>
          <div><h4>Yordam</h4><ul><li><a href="#olchamlar">O'lchamlar jadvali</a></li><li><a href="#materiallar">Parvarish</a></li><li><a href="#atelier">Atelier</a></li><li><a href="#lookbook">Lookbook</a></li></ul></div>
          <div><h4>Ijtimoiy</h4><ul><li><a href="#top">Instagram</a></li><li><a href="#top">Telegram</a></li><li><a href="#top">Pinterest</a></li></ul></div>
        </div>
        <div className="mega">{'ARVEN'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
        <div className="fbot"><span>© 2026 ARVEN Atelier. Namunaviy do'kon sayti — mahsulotlar, narxlar va manzil namuna sifatida berilgan.</span><span>Toshkentda yaratilgan</span></div>
      </div>
    </footer>
  )
}

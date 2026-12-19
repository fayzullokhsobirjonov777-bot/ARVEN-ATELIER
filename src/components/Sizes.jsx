import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { FIT, SIZE_TABLES as T } from '../data/content.js'
import { useShop } from '../context/ShopContext.jsx'

const comma = (v) => String(v).replace('.', ',')
const pickIndex = (v, bounds) => {
  for (let i = 0; i < bounds.length; i++) if (v <= bounds[i]) return i
  return bounds.length - 1
}

/** Kalkulyator natijasi: tavsiya etilgan o'lcham, matn va ishonch halqasi. */
function compute(mode, v) {
  if (mode === 's') {
    const row = T.s.r.reduce((a, r) => (Math.abs(r[0] - v.s) < Math.abs(a[0] - v.s) ? r : a))
    return {
      size: row[1],
      title: `EU ${comma(row[1])} o'lchami mos`,
      lines: [`UK ${comma(row[2])} · US ayol ${row[3]} · US erkak ${row[4]}`],
      ring: (v.s - 22) / 8 * 0.8 + 0.2,
      key: String(row[0])
    }
  }
  const t = T[mode].r
  const ci = pickIndex(v.c, t.map((r) => r[2][1]))
  const wi = pickIndex(v.w, t.map((r) => r[3][1]))
  let i = Math.max(ci, wi) + (v.f === 2 ? 1 : 0) - (v.f === 0 && ci !== wi ? 1 : 0)
  i = Math.max(0, Math.min(t.length - 1, i))
  const r = t[i]
  const mid = (a) => (a[0] + a[1]) / 2
  const dev = Math.abs(v.c - mid(r[2])) / 6 + Math.abs(v.w - mid(r[3])) / 6 + Math.abs(ci - wi) * 0.35
  const conf = Math.max(62, Math.round(98 - dev * 12))
  const len = mode === 'w'
    ? (v.h < 160 ? 'Petite (qisqa) uzunlik tavsiya etiladi' : v.h > 178 ? "Uzun (tall) variantni so'rang" : 'Standart uzunlik')
    : (v.h < 168 ? 'Qisqa (short) uzunlik' : v.h > 188 ? 'Uzun (long) uzunlik' : 'Standart (regular) uzunlik')
  return { size: r[0], title: `Sizga ${r[0]} o'lchami mos`, lines: [`EU ${r[1]} · ishonch ${conf}%`, len], ring: conf / 100, key: r[0] }
}

function Range({ id, label, out, min, max, step, value, onChange }) {
  const pct = ((value - min) / (max - min)) * 100 + '%'
  return (
    <>
      <label htmlFor={id}>{label} <output>{out}</output></label>
      <input type="range" id={id} min={min} max={max} step={step} value={value} style={{ '--p': pct }} onChange={(e) => onChange(+e.target.value)} />
    </>
  )
}

function Calculator({ onResult }) {
  const [mode, setMode] = useState('w')
  const [v, setV] = useState({ h: 170, c: 90, w: 72, f: 1, s: 25 })
  const set = (k) => (val) => setV((o) => ({ ...o, [k]: val }))

  const changeMode = (m) => {
    setMode(m)
    if (m === 'm' && v.c < 88) setV((o) => ({ ...o, c: 98, w: 84, h: 180 }))
    if (m === 'w' && v.c > 100) setV((o) => ({ ...o, c: 90, w: 72, h: 168 }))
  }

  const res = useMemo(() => compute(mode, v), [mode, v])
  useEffect(() => onResult(mode, res.key), [mode, res.key, onResult])

  return (
    <div className="panel calc rv">
      <h3>O'lcham kalkulyatori</h3>
      <p>Slayderlarni suring — tavsiya darhol yangilanadi.</p>
      <div className="seg">
        {[['w', 'Ayol'], ['m', 'Erkak'], ['s', 'Poyabzal']].map(([k, l]) => (
          <button key={k} className={mode === k ? 'on' : ''} onClick={() => changeMode(k)}>{l}</button>
        ))}
      </div>
      <div>
        {mode === 's' ? (
          <div className="fld cs">
            <Range id="cS" label="Oyoq uzunligi" out={v.s.toFixed(1).replace('.', ',') + ' sm'} min={22} max={30} step={0.5} value={v.s} onChange={set('s')} />
          </div>
        ) : (
          <>
            <div className="fld cl"><Range id="cH" label="Bo'y" out={v.h + ' sm'} min={145} max={205} value={v.h} onChange={set('h')} /></div>
            <div className="fld cl"><Range id="cC" label="Ko'krak aylanasi" out={v.c + ' sm'} min={74} max={124} value={v.c} onChange={set('c')} /></div>
            <div className="fld cl"><Range id="cW" label="Bel aylanasi" out={v.w + ' sm'} min={58} max={112} value={v.w} onChange={set('w')} /></div>
            <div className="fld cl"><Range id="cF" label="O'tirish uslubi" out={FIT[v.f]} min={0} max={2} step={1} value={v.f} onChange={set('f')} /></div>
          </>
        )}
      </div>
      <div className="res">
        <div className="ring">
          <svg viewBox="0 0 104 104">
            <circle className="bg" cx="52" cy="52" r="46" />
            <circle className="fg" cx="52" cy="52" r="46" style={{ strokeDashoffset: 289 - 289 * res.ring }} />
          </svg>
          <b>{res.size}</b>
        </div>
        <p>
          <strong>{res.title}</strong>
          {res.lines.map((l, i) => <span key={i}>{i ? <br /> : null}{l}</span>)}
        </p>
      </div>
    </div>
  )
}

export default function Sizes() {
  const { sizeTab: tab, setSizeTab: setTab } = useShop()
  const [inch, setInch] = useState(false)
  const [hl, setHl] = useState(null)
  const tabsRef = useRef(null)
  const pillRef = useRef(null)

  const movePill = () => {
    const b = tabsRef.current?.querySelector('button.on')
    if (!b) return
    pillRef.current.style.left = b.offsetLeft + 'px'
    pillRef.current.style.width = b.offsetWidth + 'px'
  }
  useLayoutEffect(movePill, [tab])
  useEffect(() => {
    addEventListener('resize', movePill)
    document.fonts?.ready.then(movePill)
    return () => removeEventListener('resize', movePill)
  }, [])

  const onResult = useMemo(() => (mode, key) => {
    setHl(key)
    setTab(mode)
  }, [setTab])

  const u = (v) => (inch ? (v / 2.54).toFixed(1).replace('.', ',') : comma(v))
  const t = T[tab]

  return (
    <section className="sizes" id="olchamlar">
      <div className="wrap">
        <div className="shead">
          <div>
            <div className="kick rv">O'lchamlar</div>
            <h2><span className="ln"><span>Mukammal</span></span><span className="ln"><span><em>o'tirish</em></span></span></h2>
          </div>
          <p className="lead rv">Jadvaldan o'lchamingizni toping yoki kalkulyatorga o'lchamlaringizni kiriting — biz tavsiya qilamiz. Tavsiya etilgan qator jadvalda yonib turadi.</p>
        </div>
        <div className="sgrid">
          <div className="panel rv">
            <div className="stabs" ref={tabsRef}>
              <span className="pill" ref={pillRef} />
              {[['w', 'Ayollar'], ['m', 'Erkaklar'], ['s', 'Poyabzal']].map(([k, l]) => (
                <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
              ))}
            </div>
            <div className="unit">
              <span>sm</span>
              <button className="sw2" aria-pressed={inch} aria-label="Dyuymga o'tkazish" onClick={() => setInch(!inch)} />
              <span>dyuym</span>
            </div>
            <div className="scroll">
              <table className="stack">
                <thead><tr>{t.h.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody key={tab + inch}>
                  {t.r.map((r, i) => {
                    const key = String(r[0])
                    return (
                      <tr key={key} className={hl === key ? 'hl' : ''} style={{ animationDelay: `${i * 45}ms` }}>
                        {r.map((c, j) => (
                          <td key={j}>
                            {Array.isArray(c) ? `${u(c[0])}–${u(c[1])}` : tab === 's' && j === 0 ? `${u(c)} ${inch ? 'dy' : 'sm'}` : comma(c)}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="howto">
              <svg viewBox="0 0 120 220" aria-hidden="true">
                <circle className="body" cx="60" cy="22" r="14" />
                <path className="body" d="M60 36v10M34 52q26-10 52 0l6 60-10 2-6-44v40l4 50-10 60H58l-2-56-2 56H42l-10-60 4-50V70l-6 44-10-2 6-60" />
                <path className="ms draw" d="M32 70q28 10 56 0" />
                <path className="ms draw" d="M38 100q22 8 44 0" />
                <path className="ms draw" d="M34 124q26 9 52 0" />
              </svg>
              <ul>
                <li><b>Ko'krak:</b> eng keng joyidan, lenta gorizontal.</li>
                <li><b>Bel:</b> tabiiy bel chizig'i, kindikdan biroz yuqori.</li>
                <li><b>Son:</b> eng keng nuqtasidan, oyoqlar birga.</li>
                <li><b>Oyoq:</b> tovondan eng uzun barmoqqacha, kechqurun o'lchang.</li>
              </ul>
            </div>
          </div>
          <Calculator onResult={onResult} />
        </div>
      </div>
    </section>
  )
}

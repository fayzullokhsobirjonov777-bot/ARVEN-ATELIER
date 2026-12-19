# ARVEN Atelier — Toshkent

Elit kiyim do'koni uchun animatsiyali sayt (namunaviy loyiha). React 19 va Vite asosida.

## Ichida nimalar bor

- Bosh qismda orqa fonda almashib turuvchi butik videosi
- Do'kon: ayollar, erkaklar, poyabzal va aksessuarlar — filtr, saralash, sevimlilar, savatcha
- Ishlaydigan rang tanlash: tanlangan rangga mahsulot rasmi brauzerning o'zida bo'yaladi
- Materiallar bo'limi (jun, kashmir, ipak, charm va boshqalar) lupa bilan
- O'lchamlar jadvali va o'lcham kalkulyatori
- Poyabzal anatomiyasi: tufli 8 qatlamga ajraladi, har bir qatlam kursor ostida jonlanadi
- Gorizontal lookbook

## Ishga tushirish

Node.js 18 yoki undan yangisi kerak.

```powershell
npm install
```

```powershell
npm run dev
```

So'ng brauzerda `http://localhost:5173` manzilini oching.

Tayyor (production) versiyani yig'ish uchun `npm run build` — natija `dist/` papkasiga tushadi va istalgan statik hostingga qo'yiladi.

## Tuzilishi

```
src/
  main.jsx                 — kirish nuqtasi
  App.jsx                  — bo'limlar tartibi va umumiy scroll effektlari
  context/ShopContext.jsx  — savatcha, sevimlilar, filtr, oynalar va bildirishnomalar holati
  data/                    — mahsulotlar, materiallar, o'lcham jadvallari
  lib/
    color.js               — rasmni tanlangan rangga bo'yash (canvas)
    motion.js              — umumiy rAF sikli va ekranga kirganda paydo bo'lish
    utils.js               — narx formati, localStorage va yordamchi funksiyalar
  components/              — Hero, Shop, Materials, ShoeAnatomy, Sizes, Lookbook, Overlays va boshqalar
  styles/global.css        — barcha uslublar
public/
  img/                     — mahsulot va bo'lim rasmlari
  vid/                     — bosh qism videolari
```

Mahsulotlar, narxlar va manzil namuna sifatida berilgan. To'lov tizimi ulanmagan.

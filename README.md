# ARVEN Atelier — Toshkent

Elit kiyim do'koni uchun bir sahifali, animatsiyali sayt (namunaviy loyiha).

## Ichida nimalar bor

- Bosh qismda orqa fonda almashib turuvchi butik videosi
- Do'kon: ayollar, erkaklar, poyabzal va aksessuarlar — filtr, saralash, sevimlilar, savatcha
- Ishlaydigan rang tanlash: tanlangan rangga mahsulot rasmi brauzerning o'zida bo'yaladi
- Materiallar bo'limi (jun, kashmir, ipak, charm va boshqalar) lupa bilan
- O'lchamlar jadvali va o'lcham kalkulyatori
- Poyabzal anatomiyasi: tufli 8 qatlamga ajraladi, har bir qatlam kursor ostida jonlanadi
- Gorizontal lookbook

## Ishga tushirish

Hech qanday build kerak emas — bu oddiy HTML, CSS va JavaScript. Rang tanlash rasmlarni canvas orqali o'qigani uchun saytni lokal server orqali oching:

```powershell
python -m http.server 5317
```

So'ng brauzerda `http://localhost:5317` manzilini oching.

## Tuzilishi

- `index.html` — butun sayt (uslublar va skriptlar shu faylning ichida)
- `img/` — mahsulot va bo'lim rasmlari
- `vid/` — bosh qism videolari

Mahsulotlar, narxlar va manzil namuna sifatida berilgan. To'lov tizimi ulanmagan.

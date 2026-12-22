# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](SHOWLAR-2.md)

```javascript
var SHOWLAR = [
    {
        ad: "Arkandaki Ayak Sesleri",
        acik: "Arkadan yaklaşan ayak sesleri, kalp atışı, hemen arkada beliren gölge ve fısıltı.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Ayak Sesi (Taş)", yon: Y_ARKA, hareket: HR_YAKLASAN, mesafe: 14, tekrar: 14, aralik: 0.45, perde: 0.9, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 8, aralik: 0.9, seviye: 1.3, gec: 2 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_ARKA, mesafe: 3.5, sure: 6, bak: true, kaybol: true, gec: 3 }),
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 2, seviye: 1.5, gec: 1 })
            ];
        }
    },
    {
        ad: "Takip Eden Gölge",
        acik: "Uzaktan başlayıp hedefi kovalayan, ayak sesli ve dumanlı bir gölge. Yakalanınca ekran kararır.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_RAST, mesafe: 6, seviye: 1.2, gec: 0 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_RAST, mesafe: 22, hareket: HR_KOVALAYAN, hiz: 2.4, sure: 26, bak: true, ayak: true, duman: true, gec: 2 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 20, aralik: 1.0, seviye: 1.2, gec: 3 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: S + "4Seni buldum.", alt: "", sure: 3, gec: 14 }),
                E("ekran", { sahne: "Fener Karanlığı", sure: 6, gec: 1 })
            ];
        }
    },
    {
        ad: "Gözler Seni İzliyor",
```

# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](KORKULAR-2.md) · [sonraki](KORKULAR-4.md)

```javascript
    { id: 29, kat: "gor", ad: "Silüet", sn: "6 sn", ac: "Önünde duman ve kırmızı gözlerden oluşan soyut bir silüet belirir. Steve değil, gerçek bir gölge.", f: function (c, op, h, y) { isEkle(c, h.getName(), "siluet", 6, { mesafe: 3 }); } },
    { id: 30, kat: "gor", ad: "Takipçi Gölge", sn: "15 sn", ac: "Arkanda duman ve kırmızı gözlerden oluşan bir gölge seni takip eder.", f: function (c, op, h, y) { isEkle(c, h.getName(), "takipci", 15, { aralik: 10, mesafe: 3 }); dongu(c, h, "kalp", 15, y); } },
    { id: 31, kat: "gor", ad: "Konuşan Figür", sn: "~10 sn", ac: "Önünde Entity 303 tarzı siyah bir figür belirir, konuşur ve üstüne koşup yok olur.", f: function (c, op, h, y) { isEkle(c, h.getName(), "figur", 10); } },
    { id: 32, kat: "gor", ad: "Etrafını Saran Karanlık", sn: "10 sn", ac: "Duman ve gölgelerden çember.", f: function (c, op, h, y) { isEkle(c, h.getName(), "karanlik", 10, { aralik: 6, mesafe: 2.5, adet: 12 }); dongu(c, h, "kalp", 10, y); } },
    { id: 33, kat: "gor", ad: "Görünmez Duvar", sn: "8 sn", ac: "Görünmez duvarlar hissi.", f: function (c, op, h, y) { isEkle(c, h.getName(), "duvar", 8, { aralik: 5, mesafe: 1.5, adet: 8 }); efektVer(h, "slowness", tk(8, y), 2); efektVer(h, "nausea", tk(4, y), 0); } },
```

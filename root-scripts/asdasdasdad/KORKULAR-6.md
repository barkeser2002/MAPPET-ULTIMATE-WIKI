# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](KORKULAR-5.md) · [sonraki](KORKULAR-7.md)

```javascript
    // ---------------- BEDEN ----------------
    { id: 20, kat: "bed", ad: "Ayaklar Ağırlaşıyor", sn: "8 sn", ac: "Yavaşlama.", f: function (c, op, h, y) { efektVer(h, "slowness", tk(8, y), 2); } },
    { id: 21, kat: "bed", ad: "Zıplayamama", sn: "6 sn", ac: "Zıplayamazsın.", f: function (c, op, h, y) { efektVer(h, "jump_boost", tk(6, y), 130); } },
    { id: 22, kat: "bed", ad: "Güçsüzlük", sn: "10 sn", ac: "Zayıflık + yorgunluk.", f: function (c, op, h, y) { efektVer(h, "weakness", tk(10, y), 1); efektVer(h, "mining_fatigue", tk(10, y), 1); } },
    { id: 23, kat: "bed", ad: "Panik Atağı", sn: "10 sn", ac: "Bulantı + körlük + yavaşlama.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(10, y), 0); efektVer(h, "slowness", tk(6, y), 1); efektVer(h, "blindness", tk(2, y), 0); ses(c, h, "block.note.basedrum", 1.0, 0.5, 0, 0); } },
    { id: 24, kat: "bed", ad: "Korkudan Donma", sn: "4 sn", ac: "Hareketsiz kalırsın.", f: function (c, op, h, y) { efektVer(h, "slowness", tk(4, y), 10); efektVer(h, "jump_boost", tk(4, y), 130); ses(c, h, "entity.endermen.stare", 0.8, 0.7, 0, 0); } },
    { id: 25, kat: "bed", ad: "Aç Karnına Korku", sn: "15 sn", ac: "Açlık + mide bulantısı.", f: function (c, op, h, y) { efektVer(h, "hunger", tk(15, y), 2); efektVer(h, "nausea", tk(5, y), 0); } },
    { id: 41, kat: "bed", ad: "Yer Çekimi Kaybı", sn: "8 sn", ac: "Havada süzülme.", f: function (c, op, h, y) { efektVer(h, "levitation", tk(3, y), 0); efektVer(h, "slowness", tk(8, y), 1); } },
    { id: 42, kat: "bed", ad: "Zihin Bulanıklığı", sn: "12 sn", ac: "Uzun süreli bulanıklık.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(12, y), 0); efektVer(h, "slowness", tk(12, y), 0); } },
```

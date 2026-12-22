# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](KORKULAR-2.md)

```javascript
var KORKULAR = [
    // ---------------- SESLER ----------------
    { id: 1, kat: "ses", ad: "Kapı Gıcırtısı", sn: "anlık", ac: "Rastgele bir yönden gıcırtılı kapı sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "block.wooden_door.open", 1.0, 0.6, 5); } },
    { id: 2, kat: "ses", ad: "Mağara Sesi", sn: "anlık", ac: "Derin mağara ambiyansı.", f: function (c, op, h, y) { ses(c, h, "ambient.cave", 1.0, 1.0, 0, 0); } },
    { id: 3, kat: "ses", ad: "Uzaktan Çığlık", sn: "anlık", ac: "Uzaktan çığlık sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.ghast.scream", 0.6, 0.5, 14); } },
    { id: 4, kat: "ses", ad: "Yaklaşan Adımlar", sn: "12 sn", ac: "Görünmeyen biri yaklaşır.", f: function (c, op, h, y) { dongu(c, h, "adim", 12, y); } },
    { id: 5, kat: "ses", ad: "Kalp Atışı", sn: "15 sn", ac: "Kendi kalp atışını duyarsın.", f: function (c, op, h, y) { dongu(c, h, "kalp", 15, y); } },
    { id: 6, kat: "ses", ad: "Fısıltılar", sn: "40 sn", ac: "Rastgele fısıltılar.", f: function (c, op, h, y) { dongu(c, h, "fisilti", 40, y); } },
    { id: 7, kat: "ses", ad: "Creeper Tıslaması", sn: "anlık", ac: "Arkandan creeper sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.creeper.primed", 1.0, 1.0, 2); } },
    { id: 8, kat: "ses", ad: "Ender Bakışı", sn: "anlık", ac: "Enderman bakış sesi.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.endermen.stare", 1.0, 0.8, 3); } },
    { id: 9, kat: "ses", ad: "Kıyamet Sesi", sn: "anlık", ac: "Wither doğuş sesi.", f: function (c, op, h, y) { ses(c, h, "entity.wither.spawn", 0.7, 0.8, 0, 0); } },
```

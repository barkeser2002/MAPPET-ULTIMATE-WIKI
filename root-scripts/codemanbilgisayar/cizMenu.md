# codemanbilgisayar.js — cizMenu() (satır 1820)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizMenu(O, p, st, L, t) {
    var ogeler = [
        ["menu:yeni_posta", "Yeni posta", "bubble"],
        ["menu:yeni_belge", "Yeni belge", "file"],
        ["menu:yeni_klasor", "Yeni klasor", "folder"],
        ["menu:cizim", "Yeni cizim", "edit"],
        ["-"],
        ["menu:duvar", "Sonraki duvar kagidi", "image"],
        ["menu:tema", "Sonraki tema", "material"],
        ["menu:yenile", "Yenile", "refresh"],
        ["-"],
        ["app:ayar", "Ayarlar", "gear"],
        ["app:bilgi", "Bu bilgisayar", "processor"]
    ];
    var w = 140, h = 6;
    for (var i = 0; i < ogeler.length; i++) h += ogeler[i][0] === "-" ? 5 : 15;
    var x = clamp(st.menuX, 2, L.W - w - 2), y = clamp(st.menuY, 2, L.H - h - 2);
    O.sh(x, y, w, h, 6);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, alfa(t.pan, 0xf8));
    O.hit(x, y, w, h, "yok");
    var cy = y + 3;
    for (var j = 0; j < ogeler.length; j++) {
        var o = ogeler[j];
        if (o[0] === "-") { O.r(x + 6, cy + 2, w - 12, 1, t.cizgi); cy += 5; continue; }
        O.i(o[2], x + 11, cy + 7, t.soluk);
        O.t(o[1], x + 22, cy + 4, t.yazi, 0);
        O.hov(x + 2, cy, w - 4, 15, alfa(t.vurgu, 0x88));
        O.hit(x + 2, cy, w - 4, 15, o[0]);
        cy += 15;
    }
}
```

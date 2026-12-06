# codemanmarketyonetimpaneli.js — cizDurum() (satır 199)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDurum(g, p) {
    var d = DURUM[ad(p)] || "";
    var renk = d ? (d.indexOf("HATA") === 0 ? TEMA.hata : TEMA.zumrut) : TEMA.soluk;
    cerceve(g, 8, 200, 400, 24, TEMA.kart, TEMA.kart);
    kutu(g, 8, 200, 3, 24, renk);
    yaz(g, kirp(d || "Slot sec, elindeki itemi koy, fiyat ve stok ayarla.", 386), 15, 208, renk);
}
```

# codemanmarket.js — alButonu() (satır 233)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function alButonu(b, p, veri) {
    if (!b) return;
    var s = veri.slotlar[SECIM[ad(p)] || 0], aktif = s.dolu && s.stok > 0 && zumrutSay(p) >= s.fiyat;
    b.label(!s.dolu ? "SLOT BOS" : (s.stok <= 0 ? "STOK TUKENDI" : "SATIN AL (" + s.fiyat + " ELMAS)"));
    b.background(rgb(aktif ? TEMA.zumrutKoyu : TEMA.koyuKutu));
    b.color(rgb(aktif ? TEMA.beyaz : TEMA.silik));
}
```

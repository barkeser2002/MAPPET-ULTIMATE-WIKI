# codemanmarket.js — slotButonu() (satır 225)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotButonu(b, s, secili) {
    if (!b) return;
    var stokVar = s.dolu && s.stok > 0;
    b.label(kirp((s.dolu ? s.ad : "- bos -"), 88));
    b.background(rgb(secili ? TEMA.morKoyu : (stokVar ? TEMA.kartAcik : TEMA.koyuKutu)));
    b.color(rgb(secili ? TEMA.beyaz : (s.dolu ? (stokVar ? TEMA.soluk : TEMA.hata) : TEMA.silik)));
}
```

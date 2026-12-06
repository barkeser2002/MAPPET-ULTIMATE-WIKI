# codemanmarketyonetimpaneli.js — slotButonu() (satır 207)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotButonu(b, s, secili) {
    if (!b) return;
    b.label(kirp(s.dolu ? s.ad : "- bos -", 88));
    b.background(rgb(secili ? TEMA.morKoyu : (s.dolu ? TEMA.kartAcik : TEMA.koyuKutu)));
    b.color(rgb(secili ? TEMA.beyaz : (s.dolu ? (s.stok > 0 ? TEMA.soluk : TEMA.hata) : TEMA.silik)));
}
```

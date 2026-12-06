# codemankasilma.js — butonAyarla() (satır 148)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function butonAyarla(b, p) {
    if (!b) return;
    var kalan = kalanSn(p), hazir = kalan <= 0;
    b.label(hazir ? "KAYNAKLARI AL" : "BEKLE: " + sureYazi(kalan));
    b.background(rgb(hazir ? TEMA.hazirKoyu : TEMA.koyuKirmizi));
    b.color(rgb(hazir ? TEMA.beyaz : TEMA.soluk));
}
```

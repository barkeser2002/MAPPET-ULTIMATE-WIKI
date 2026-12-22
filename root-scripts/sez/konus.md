# sez.js — konus() (satır 157)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function konus(S, ctx, kim, metin) {
    var K = KARAKTER[kim];
    var ad = { text: K.ad, color: K.renk, bold: true };
    var m = { text: metin, color: K.metin || "white" };
    if (K.ital) m.italic = true;
    if (K.kalin) m.bold = true;
    tr(S, ctx, { text: "", extra: [{ text: "▌ ", color: "dark_red" }, ad, { text: " » ", color: "dark_gray" }, m] });
}
```

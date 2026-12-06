# codemanbilgisayar.js — kw() (satır 181)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- metin olcumu (gercek MC font genislikleri) ----------
function kw(ch) {
    var k = ch.charCodeAt(0);
    if (k >= 32 && k <= 126) return FONT_W.charCodeAt(k - 32) - 48;
    if (k === 167) return 0;
    return 6;
}
```

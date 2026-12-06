# test.js — cerceve() (satır 2234)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  UI YARDIMCILARI
// =====================================================================
function cerceve(G, x, y, w, h, c) {
    G.rect(x, y, w, 1, c);
    G.rect(x, y + h - 1, w, 1, c);
    G.rect(x, y, 1, h, c);
    G.rect(x + w - 1, y, 1, h, c);
}
```

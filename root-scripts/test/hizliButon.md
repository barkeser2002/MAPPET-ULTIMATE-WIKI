# test.js — hizliButon() (satır 1502)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizliButon(G, x, y, w, h, act, label, ik, t) {
    G.rect(x, y, w, h, t.cam2);
    G.rect(x, y, w, 1, t.cizgi);
    G.rect(x, y, 2, h, t.vurgu);
    ikon(G, ik, x + 6, y + Math.floor((h - 12) / 2), 12, t.vurgu2);
    G.text(label, x + 22, y + Math.floor((h - 8) / 2), t.yazi, 0, 0);
    G.hit(x, y, w, h, act);
}
```

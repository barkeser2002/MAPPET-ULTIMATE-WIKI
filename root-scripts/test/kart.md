# test.js — kart() (satır 1330)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function kart(G, x, y, w, h, t) {
    G.rect(x, y, w, h, t.cam);
    G.rect(x, y, w, 1, t.cizgi);
    G.rect(x, y + h - 1, w, 1, renkKarart(t.cizgi, 0.7));
    G.rect(x, y, 1, h, t.cizgi);
    G.rect(x + w - 1, y, 1, h, renkKarart(t.cizgi, 0.7));
    G.grad(x + 1, y + 1, w - 2, Math.floor(h * 0.4), renkAlpha(t.vurgu, 0x14), renkAlpha(t.vurgu, 0x00));
}
```

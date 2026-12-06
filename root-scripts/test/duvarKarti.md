# test.js — duvarKarti() (satır 2664)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function duvarKarti(G, x, y, w, h, duvar, secili, act, t) {
    G.grad(x, y, w, h, duvar.a, duvar.b);
    G.grad(x, y, w, Math.floor(h * 0.5), renkAlpha(duvar.c, 0x55), renkAlpha(duvar.a, 0x00));
    G.rect(x, y + h - 16, w, 16, 0xaa070d18);
    G.text(duvar.ad, x + w / 2, y + h - 13, t.yazi, 0.5, 0);
    cerceve(G, x, y, w, h, secili ? t.vurgu2 : t.cizgi);
    if (secili) G.rect(x + 3, y + 3, 5, 5, t.vurgu2);
    G.hit(x, y, w, h, act);
}
```

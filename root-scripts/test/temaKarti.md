# test.js — temaKarti() (satır 2650)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function temaKarti(G, x, y, w, h, tema, secili, act, t) {
    G.rect(x, y, w, h, secili ? t.secim : t.cam);
    cerceve(G, x, y, w, h, secili ? t.vurgu : t.cizgi);
    G.grad(x + 1, y + 1, 64, h - 2, tema.bg2, tema.bg1);
    G.rect(x + 8, y + 8, 48, 8, tema.vurgu);
    G.rect(x + 8, y + 20, 48, 4, tema.cam2);
    G.rect(x + 8, y + 28, 48, 4, tema.cizgi);
    G.rect(x + 8, y + 36, 48, 4, tema.yazi);
    G.text(tema.ad, x + 76, y + 14, t.yazi, 0, 0);
    G.text(secili ? "SECILI" : "Tema", x + 76, y + 30, secili ? t.vurgu2 : t.soluk, 0, 0);
    G.text("Gece arayuzu", x + 76, y + 46, t.soluk, 0, 0);
    G.hit(x, y, w, h, act);
}
```

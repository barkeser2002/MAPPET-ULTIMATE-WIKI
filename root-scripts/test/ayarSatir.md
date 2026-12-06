# test.js — ayarSatir() (satır 2640)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  AYARLAR
// =====================================================================
function ayarSatir(G, x, y, w, label, desc, acik, act, t) {
    G.rect(x, y, w, 40, t.cam);
    G.rect(x, y, w, 1, t.cizgi);
    G.text(label, x + 10, y + 7, t.yazi, 0, 0);
    G.text(desc, x + 10, y + 20, t.soluk, 0, 0);
    G.rect(x + w - 50, y + 11, 36, 18, acik ? t.vurgu : t.cizgi);
    G.rect(x + w - 48 + (acik ? 18 : 0), y + 13, 14, 14, acik ? t.yazi : t.soluk);
    G.hit(x, y, w, 40, act);
}
```

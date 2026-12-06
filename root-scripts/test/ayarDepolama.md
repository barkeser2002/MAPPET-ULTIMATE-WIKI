# test.js — ayarDepolama() (satır 2674)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarDepolama(G, x, y, w, label, deger, max, renk, t) {
    var oran = max > 0 ? Math.min(1, deger / max) : 0;
    G.text(label, x, y, t.yazi, 0, 0);
    G.text(String(deger) + " / " + String(max), x + w, y, t.soluk, 1, 0);
    G.rect(x, y + 13, w, 6, t.cam);
    G.rect(x, y + 13, Math.max(1, Math.floor(w * oran)), 6, renk);
}
```

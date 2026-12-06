# test.js — mailNavItem() (satır 1562)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailNavItem(G, x, y, w, h, label, count, active, act, t) {
    G.rect(x, y, w, h, active ? t.secim : t.cam2);
    if (active) G.rect(x, y, 3, h, t.vurgu);
    G.text(label, x + 10, y + Math.floor((h - 8) / 2), active ? t.yazi : t.soluk, 0, 0);
    if (count > 0) {
        G.rect(x + w - 28, y + 7, 20, 12, active ? t.vurgu : t.cizgi);
        G.text(String(count), x + w - 18, y + 9, t.yazi, 0.5, 0);
    }
    G.hit(x, y, w, h, act);
}
```

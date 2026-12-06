# test.js — fileQuickItem() (satır 1716)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DOSYALAR
// =====================================================================
function fileQuickItem(G, x, y, w, h, label, ik, count, active, act, t) {
    G.rect(x, y, w, h, active ? t.secim : t.cam2);
    if (active) G.rect(x, y, 3, h, t.vurgu);
    ikon(G, ik, x + 7, y + Math.floor((h - 12) / 2), 12, active ? t.vurgu2 : t.soluk);
    G.text(label, x + 24, y + Math.floor((h - 8) / 2), active ? t.yazi : t.soluk, 0, 0);
    if (count > 0) G.text(String(count), x + w - 8, y + Math.floor((h - 8) / 2), t.soluk, 1, 0);
    G.hit(x, y, w, h, act);
}
```

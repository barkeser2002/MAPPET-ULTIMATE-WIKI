# guctasi.js — castStop() (satır 812)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- dur
function castStop(c, pl)
{
    var bad = authOf(c, pl);

    if (bad) return bad;

    var uid = String(pl.getUniqueId());
    var P = pGet(uid);
    var n = (P.bm > 0 ? 1 : 0) + (P.ov ? 1 : 0) + (P.nv ? 1 : 0);

    if (P.ov) ovRemove(pl);
    if (P.nv) pl.removePotion(mappet.getPotion("slowness"));

    pSet(uid, {bm: 0, ov: 0, nv: null, t: 0});

    return res(n > 0, n > 0 ? "T\u00fcm g\u00fc\u00e7ler durduruldu." : "Durdurulacak aktif g\u00fc\u00e7 yok.");
}
```

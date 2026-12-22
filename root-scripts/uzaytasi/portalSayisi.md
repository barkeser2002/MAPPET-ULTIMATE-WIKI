# uzaytasi.js — portalSayisi() (satır 781)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   PORTALLAR
// =====================================================================
// d: [0 id, 1 aDim, 2 ax, 3 ay, 4 az, 5 ayaw, 6 bDim, 7 bx, 8 by, 9 bz, 10 byaw, 11 bitis, 12 r, 13 ikiYon, 14 erisim, 15 stil]
function portalSayisi(sahipAd)
{
    var D = depo();
    var ks = anahtarlar(D.get("po"));
    var n = 0;

    for (var i = 0; i < ks.length; i++) if (lc(D.get("po").get(ks[i])) === lc(sahipAd)) n++;

    return n;
}
```

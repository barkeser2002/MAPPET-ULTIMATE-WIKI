# amasyalimentalhistory.js — aniListesi() (satır 1775)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN: ANILAR (denek)
// =====================================================================
function aniListesi(B, ad, sev)
{
    var l = anilar(B.c, ad);

    l.sort(function (a, b) { return b.yil - a.yil; });

    return l;
}
```

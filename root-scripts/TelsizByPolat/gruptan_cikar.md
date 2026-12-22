# TelsizByPolat.js — gruptan_cikar() (satır 242)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gruptan_cikar(c, gid, isim)
{
    var uyeler = grupUyeleri(c, gid).filter(function (u) { return u !== isim; });
    var benim = gruplarim(c, isim).filter(function (g) { return g !== String(gid); });

    csvYaz(c, "wp_grup_" + gid + "_uyeler", uyeler);
    csvYaz(c, "wp_gruplarim_" + isim, benim);
}
```

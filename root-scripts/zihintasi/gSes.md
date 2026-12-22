# zihintasi.js — gSes() (satır 601)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 6) SES
function gSes(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var m = str(st, "zt_msg");

    if (m === "") m = "Beni duyabiliyor musun?";

    sesGonder(c, p, hd.h, m);

    return true;
}
```

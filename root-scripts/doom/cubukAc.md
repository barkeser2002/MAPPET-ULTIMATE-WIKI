# doom.js — cubukAc() (satır 2399)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cubukAc(p, r)
{
    if (!CFG.cubuk) return;

    r.cubukAcik = true;
    r.cubukImza = [];

    if (typeof r.cubukSec !== "number") r.cubukSec = 0;

    try
    {
        cubukYedekle(p);
        p.setHotbarIndex(CUBUK_ORTA);
        cubukKur(p, r, true);
    }
    catch (err) { hataYaz("cubukAc", err); }

    secimHudAc(p, r);
}
```

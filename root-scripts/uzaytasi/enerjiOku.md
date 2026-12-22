# uzaytasi.js — enerjiOku() (satır 246)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiOku(p)
{
    if (sinirsizMi(p)) return AYAR.enerjiMax;

    var d = p.getStates();

    if (!d.has("uz_e")) return AYAR.enerjiMax;

    var gecen = (simdi() - Number(d.getNumber("uz_et"))) / 1000;

    return Math.min(AYAR.enerjiMax, Number(d.getNumber("uz_e")) + Math.max(0, gecen) * AYAR.enerjiYenilenme);
}
```

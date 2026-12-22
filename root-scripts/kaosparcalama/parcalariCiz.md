# kaosparcalama.js — parcalariCiz() (satır 937)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  G\u00d6RSEL: par\u00e7alar, ip\u00e7ikler, eller, kan sisi
// ---------------------------------------------------------------------
function parcalariCiz(w, rec, ph, k, tt, guc)
{
    var adim = [0, 0.34, 0.24, 0.17][rec.fx];
    var dolgu = Math.round([0, 3, 6, 10][rec.fx] * guc);
    var olcek = ph >= 3 ? 1.0 + Math.sin(tt * 0.2) * 0.04 : 1.0;

    for (var i = 0; i < PARCA.length; i++)
    {
        var d = parcaDurum(rec, i, ph, k, tt);

        kutuCiz(w, d.c[0], d.c[1], d.c[2], PARCA[i].s, d.r[0], d.r[1], d.r[2], adim, dolgu, olcek);
    }
}
```

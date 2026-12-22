# kaosparcalama.js — kayitOku() (satır 222)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KAYITLAR (bellekte JSON)
// ---------------------------------------------------------------------
function kayitOku(p)
{
    var raw = mappet.get("zk.a." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

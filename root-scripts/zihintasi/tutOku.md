# zihintasi.js — tutOku() (satır 215)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TUTULANLAR (kontrol / telekinezi / yan\u0131lsama) - bellekte JSON
// ---------------------------------------------------------------------
function tutOku(p)
{
    var raw = mappet.get("zt.h." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

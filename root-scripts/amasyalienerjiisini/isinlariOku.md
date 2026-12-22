# amasyalienerjiisini.js — isinlariOku() (satır 233)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function isinlariOku(p)
{
    var raw = mappet.get("eb.b." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

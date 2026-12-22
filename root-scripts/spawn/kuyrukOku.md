# spawn.js — kuyrukOku() (satır 259)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function kuyrukOku(p)
{
    var raw = mappet.get("hs.q." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

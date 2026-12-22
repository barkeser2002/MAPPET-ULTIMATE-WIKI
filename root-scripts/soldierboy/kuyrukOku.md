# soldierboy.js — kuyrukOku() (satır 338)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function kuyrukOku(p)
{
    var raw = mappet.get("sb.q." + lc(p.getName()));

    if (raw === null || raw === undefined) return [];

    try { var a = JSON.parse(String(raw)); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

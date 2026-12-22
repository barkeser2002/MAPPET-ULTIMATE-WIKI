# amasyalienerjiisini.js — isaretOku() (satır 221)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function isaretOku(st)
{
    var raw = str(st, "eb_mk");

    if (raw === "") return [];

    try { var a = JSON.parse(raw); return (a && a.length !== undefined) ? a : []; }
    catch (err) { return []; }
}
```

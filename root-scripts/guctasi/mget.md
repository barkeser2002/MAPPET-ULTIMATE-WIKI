# guctasi.js — mget() (satır 93)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function mget(key, def)
{
    var v = mappet.get(key);

    if (v === null || v === undefined || String(v).length === 0) return def;

    try { return JSON.parse(String(v)); }
    catch (e) { return def; }
}
```

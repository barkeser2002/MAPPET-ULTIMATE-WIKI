# evren.js — jparse() (satır 128)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function jparse(raw, def)
{
    if (raw === null || raw === undefined) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}
```

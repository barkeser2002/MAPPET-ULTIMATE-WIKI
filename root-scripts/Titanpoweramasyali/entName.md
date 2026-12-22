# Titanpoweramasyali.js — entName() (satır 156)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function entName(e)
{
    if (e === null || e === undefined) return "-";

    try { return String(e.getName()) + (e.isPlayer() ? " (oyuncu)" : " (varl\u0131k)"); }
    catch (err) { return "?"; }
}
```

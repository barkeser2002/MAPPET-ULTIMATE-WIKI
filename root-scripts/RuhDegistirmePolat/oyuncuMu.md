# RuhDegistirmePolat.js — oyuncuMu() (satır 49)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuMu(e)
{
    try { return e !== null && e !== undefined && e.isPlayer(); } catch (err) { return false; }
}
```

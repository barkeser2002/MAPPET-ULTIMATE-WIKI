# RuhDegistirmePolat.js — kopya() (satır 562)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TAKAS: envanter + morph
// ---------------------------------------------------------------------
function kopya(s)
{
    return (s === null || s === undefined || s.isEmpty()) ? null : s.copy();
}
```

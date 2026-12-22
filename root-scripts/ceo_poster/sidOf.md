# ceo_poster.js — sidOf() (satır 79)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YARDIMCILAR (guvenli)
// =====================================================================
function sidOf(c)
{
    try { var s = c.getScript(); if (s) return String(s); } catch (e) {}
    return SCRIPT_ID;
}
```

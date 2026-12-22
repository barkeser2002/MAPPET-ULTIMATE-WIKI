# KezarAda.js — isPlayer() (satır 859)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function isPlayer(v)
{
    if (!v) return false;
    try { if (v.isPlayer && v.isPlayer()) return true; } catch (e1) {}
    try { return !!(v.send && v.getName); } catch (e2) {}
    return false;
}
```

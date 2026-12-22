# KezarAda.js — listSize() (satır 874)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function listSize(list)
{
    if (!list) return 0;
    try { if (list.size) return Number(list.size()); } catch (e1) {}
    try { if (list.length !== undefined) return Number(list.length); } catch (e2) {}
    return 0;
}
```

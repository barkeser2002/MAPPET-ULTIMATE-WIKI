# KezarAda.js — listGet() (satır 882)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function listGet(list, i)
{
    try { if (list.get) return list.get(i); } catch (e1) {}
    try { return list[i]; } catch (e2) {}
    return null;
}
```

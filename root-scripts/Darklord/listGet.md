# Darklord.js — listGet() (satır 3305)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function listGet(list, index)
{
    try { return list.get(index); } catch (e1) {}
    try { return list[index]; } catch (e2) {}
    return null;
}
```

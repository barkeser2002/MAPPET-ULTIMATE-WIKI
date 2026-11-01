# Darklord.js — listSize() (satır 3298)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function listSize(list)
{
    try { return list.size(); } catch (e1) {}
    try { return list.length; } catch (e2) {}
    return 0;
}
```

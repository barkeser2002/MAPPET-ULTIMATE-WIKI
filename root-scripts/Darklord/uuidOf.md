# Darklord.js — uuidOf() (satır 3419)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function uuidOf(entity)
{
    try { return String(entity.getUniqueId()); } catch (e1) {}
    return "";
}
```

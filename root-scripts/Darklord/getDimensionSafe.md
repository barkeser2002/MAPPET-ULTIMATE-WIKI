# Darklord.js — getDimensionSafe() (satır 3379)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getDimensionSafe(entity)
{
    try { return Number(entity.getDimension()); } catch (e1) {}
    try { return Number(dbFieldAny(mcPlayerOf(entity), ["dimension", "field_71093_bK"])); } catch (e2) {}
    return 0;
}
```

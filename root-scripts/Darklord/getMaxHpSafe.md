# Darklord.js — getMaxHpSafe() (satır 3372)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMaxHpSafe(entity)
{
    try { return Number(entity.getMaxHp()); } catch (e1) {}
    try { return Number(entity.getMaxHealth()); } catch (e2) {}
    return 20;
}
```

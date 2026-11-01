# Darklord.js — getHpSafe() (satır 3365)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getHpSafe(entity)
{
    try { return Number(entity.getHp()); } catch (e1) {}
    try { return Number(entity.getHealth()); } catch (e2) {}
    return 20;
}
```

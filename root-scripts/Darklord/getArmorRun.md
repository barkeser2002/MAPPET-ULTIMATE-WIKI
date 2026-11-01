# Darklord.js — getArmorRun() (satır 2687)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getArmorRun(name)
{
    try { return Number(mappet.get(armorKey(ARMOR_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}
```

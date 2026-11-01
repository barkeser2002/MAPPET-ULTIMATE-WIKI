# Darklord.js — setArmorActive() (satır 2682)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setArmorActive(name, value)
{
    try { mappet.set(armorKey(ARMOR_ACTIVE_PREFIX, name), Boolean(value)); } catch (e) {}
}
```

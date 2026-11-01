# Darklord.js — isArmorActive() (satır 2670)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function isArmorActive(name)
{
    try
    {
        var value = mappet.get(armorKey(ARMOR_ACTIVE_PREFIX, name));
        return value === true || String(value) === "true";
    }
    catch (e) {}

    return false;
}
```

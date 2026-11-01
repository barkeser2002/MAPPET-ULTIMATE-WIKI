# Darklord.js — toggleBloodArmor() (satır 2654)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleBloodArmor(c, p)
{
    if (isArmorActive(p.getName()))
    {
        stopBloodArmor(p, true);
        return;
    }

    startBloodArmor(c, p);
}
```

# Darklord.js — stopBloodArmor() (satır 2713)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopBloodArmor(p, announce)
{
    setArmorActive(p.getName(), false);
    removePotionSafe(p, "resistance");
    removePotionSafe(p, "minecraft:resistance");
    removePotionSafe(p, "absorption");
    removePotionSafe(p, "minecraft:absorption");
    removePotionSafe(p, "slowness");
    removePotionSafe(p, "minecraft:slowness");

    if (announce) p.send(TAG + "\u00a78Kara kan kaplama dagildi.");
}
```

# MercanRey2.js — entityText() (satır 362)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function entityText(entity)
{
    var parts = [entity.getName(), entity.getEntityId()];

    try { parts.push(stackText(entity.getMainItem())); } catch (e) {}
    try { parts.push(stackText(entity.getOffItem())); } catch (e2) {}
    try { parts.push(stackText(entity.getHelmet())); } catch (e3) {}
    try { parts.push(stackText(entity.getChestplate())); } catch (e4) {}
    try { parts.push(stackText(entity.getLeggings())); } catch (e5) {}
    try { parts.push(stackText(entity.getBoots())); } catch (e6) {}

    if (entity.isPlayer())
    {
        try
        {
            var factions = entity.getFactions();
            var iterator = factions.iterator();

            while (iterator.hasNext())
            {
                parts.push(String(iterator.next()));
            }
        }
        catch (e7)
        {}
    }

    return lower(parts.join(" "));
}
```

# cekim_kuyusu.js — sendToAffected() (satır 120)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
/*
 * Mesajı YALNIZCA kuyuya çekilecek OYUNCULARA ve kullanan kişiye gönderir.
 * Diğer oyunculara/izleyicilere chat üzerinden mesaj gitmez.
 */
function sendToAffected(world, cx, cy, cz, caster, victimText, casterText)
{
    if (!world)
    {
        return;
    }

    var entities = world.getEntities(cx, cy, cz, RADIUS);
    var i;
    var entity;

    for (i = 0; i < entities.size(); i++)
    {
        entity = entities.get(i);

        if (!entity)
        {
            continue;
        }

        try
        {
            if (!entity.isPlayer())
            {
                continue;
            }

            if (entity.isSame(caster))
            {
                continue;
            }
        }
        catch (e)
        {
            continue;
        }

        sendToEntity(entity, victimText);
    }

    if (caster)
    {
        sendToEntity(caster, casterText);
    }
}
```

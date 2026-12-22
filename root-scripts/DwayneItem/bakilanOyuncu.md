# DwayneItem.js — bakilanOyuncu() (satır 202)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// Baktığım oyuncu (yoksa null)
function bakilanOyuncu(p)
{
    try
    {
        var ray = p.rayTrace(TARAMA_MESAFE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc rayTrace hatasi: " + err);
    }

    return null;
}
```

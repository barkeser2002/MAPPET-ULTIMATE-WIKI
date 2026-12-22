# zamankontrol.js — entityCoz() (satır 756)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function entityCoz(c, e, uuid)
{
    var D = depo();

    try { e.unlockPosition(); e.unlockRotation(); } catch (err) {}

    if (e.isLivingBase())
    {
        paralizAl(c, e);

        if (e.isPlayer())
        {
            efektAl(e, "mining_fatigue");
            efektAl(e, "weakness");
        }
        else
        {
            var ai = D.get("ai").get(uuid);

            e.setAIEnabled(ai === null || ai === undefined ? true : (ai === true));
        }
    }
}
```

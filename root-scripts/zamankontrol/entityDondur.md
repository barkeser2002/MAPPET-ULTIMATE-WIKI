# zamankontrol.js — entityDondur() (satır 718)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ZAMANI DURDUR / AÇ
// =====================================================================
function entityDondur(c, e)
{
    var D = depo();
    var uuid = String(e.getUniqueId());

    if (D.get("dondu").containsKey(uuid)) return false;

    var pos = e.getPosition();

    D.get("dondu").put(uuid, true);

    if (e.isLivingBase())
    {
        if (!e.isPlayer()) D.get("ai").put(uuid, e.isAIEnabled());

        paralizVer(c, e);
        e.lockPosition(pos.x, pos.y, pos.z);
        e.lockRotation(e.getYaw(), e.getPitch(), e.getYawHead());

        if (e.isPlayer())
        {
            efektVer(e, "mining_fatigue", DONMA_SURESI_TICK, 255);
            efektVer(e, "weakness", DONMA_SURESI_TICK, 255);
        }
        else
        {
            e.setAIEnabled(false);
        }
    }
    else
    {
        e.lockPosition(pos.x, pos.y, pos.z);
        e.setMotion(0, 0, 0);
    }

    return true;
}
```

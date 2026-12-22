# mask.js — cancelStun() (satır 401)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function cancelStun(c, name)
{
    var gm = c.getServer().getPlayer(name);

    if (!gm) return false;

    var pots = ["slowness", "jump_boost", "mining_fatigue", "weakness"];

    for (var i = 0; i < pots.length; i++) gm.removePotion(mappet.getPotion(pots[i]));

    mappet.set(NS + "st." + String(gm.getUniqueId()), 0);

    return true;
}
```

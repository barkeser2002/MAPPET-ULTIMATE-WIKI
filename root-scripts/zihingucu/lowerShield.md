# zihingucu.js — lowerShield() (satır 367)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function lowerShield(p)
{
    if (!shieldOn(p)) return false;

    focusSync(p);
    p.getStates().setNumber("mz.shield", 0);

    var pos = p.getPosition();

    if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.5, 1.8);

    p.send(CHAT + "Kalkan\u0131 indirdin.");

    return true;
}
```

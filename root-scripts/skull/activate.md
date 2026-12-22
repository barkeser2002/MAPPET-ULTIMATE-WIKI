# skull.js — activate() (satır 348)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function activate(c, p)
{
    if (isOn(p)) return false;

    p.getStates().setNumber("sk.on", 1);
    startLoop(c, p, true);

    var pos = p.getPosition(), w = p.getWorld();

    snd(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.55, 1.5);
    p.send(CHAT + "Kafataslar\u0131 y\u00fckseliyor...");

    return true;
}
```

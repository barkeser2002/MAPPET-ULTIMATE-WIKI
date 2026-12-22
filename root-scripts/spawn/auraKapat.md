# spawn.js — auraKapat() (satır 547)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function auraKapat(c, p)
{
    p.getStates().setNumber("hs_on", 0);

    var w = p.getWorld();
    var pos = p.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 18, 0.4, 0.6, 0.4, 0.04);
    ses(w, "minecraft:block.fire.extinguish", pos.x, pos.y, pos.z, 0.7, 0.6);
    mesaj(p, "Hellspawn sakinle\u015fti.");
}
```

# spawnpelerin.js — kostumDagit() (satır 343)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function kostumDagit(c, p)
{
    var st = p.getStates();

    st.setNumber("lt_on", 0);
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 20, 0.4, 0.7, 0.4, 0.04);
    ses(w, "minecraft:block.fire.extinguish", pos.x, pos.y, pos.z, 0.7, 0.6);
    mesaj(p, "Leetha omurgana ekildi.");
}
```

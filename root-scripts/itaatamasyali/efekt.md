# itaatamasyali.js — efekt() (satır 154)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function efekt(hedef, tip)
{
    if (!A.efekt) return;

    try
    {
        var w = hedef.getWorld();
        var p = hedef.getPosition();
        var i;

        if (tip === "basla")
        {
            for (i = 0; i < 28; i++) altin(w, p.x + Math.cos(i * Math.PI / 14) * 0.9, p.y + 0.1, p.z + Math.sin(i * Math.PI / 14) * 0.9);

            par(w, "enchantmenttable", p.x, p.y + 1.9, p.z, 16, 0.4, 0.3, 0.4, 0.6);
            w.playSound("minecraft:block.enchantment_table.use", p.x, p.y, p.z, 0.6, 1.4);
        }
        else if (tip === "tut")
        {
            var t = new Date().getTime() / 500;

            for (i = 0; i < 10; i++) altin(w, p.x + Math.cos(t + i * Math.PI / 5) * 0.8, p.y + 0.08, p.z + Math.sin(t + i * Math.PI / 5) * 0.8);

            par(w, "enchantmenttable", p.x, p.y + 1.6, p.z, 3, 0.3, 0.2, 0.3, 0.4);
        }
        else if (tip === "kalk")
        {
            par(w, "happyVillager", p.x, p.y + 1, p.z, 10, 0.4, 0.5, 0.4, 0.0);

            for (i = 0; i < 20; i++) altin(w, p.x + Math.cos(i * Math.PI / 10) * 0.6, p.y + 0.1 + i * 0.09, p.z + Math.sin(i * Math.PI / 10) * 0.6);

            w.playSound("minecraft:entity.experience_orb.pickup", p.x, p.y, p.z, 0.5, 1.2);
        }
    }
    catch (e) {}
}
```

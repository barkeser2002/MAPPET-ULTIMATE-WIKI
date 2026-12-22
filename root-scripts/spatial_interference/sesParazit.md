# spatial_interference.js — sesParazit() (satır 460)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Çeşitli tuhaf ses desenleri
function sesParazit(c, p, L, guclu)
{
    var ad = String(p.getName());
    var tur = rastgele(L >= 3 ? ["statik", "vizilti", "zap", "portal", "ters", "fisilti"] : ["statik", "vizilti", "zap", "ters"]);
    var vol = sinirla(0.25 + L * 0.12, 0.2, 0.9);
    var i;

    function cal(tick, id, v, pitch)
    {
        sonra(c, tick, function (e)
        {
            var pp = oyuncuBul(e, ad);

            if (pp !== null) sesCal(pp, id, v, pitch);
        });
    }

    if (tur === "statik")
    {
        var n = 5 + Math.round(L * 2);

        for (i = 0; i < n; i++) cal(rint(0, 7), "minecraft:block.note.snare", vol * 0.7, 1.5 + Math.random() * 0.5);
    }
    else if (tur === "vizilti")
    {
        cal(0, "minecraft:block.note.bass", vol * 1.4, 0.5);
        cal(3, "minecraft:block.note.bass", vol * 1.2, 0.6);
        cal(5, "minecraft:block.redstone_torch.burnout", vol, 0.8);
    }
    else if (tur === "zap")
    {
        cal(0, "minecraft:entity.guardian.attack", vol * 0.7, 1.6 + Math.random() * 0.4);

        for (i = 0; i < 4; i++) cal(rint(1, 6), "minecraft:ui.button.click", vol, 1.2 + Math.random() * 0.8);
    }
    else if (tur === "portal")
    {
        cal(0, "minecraft:block.portal.ambient", vol * 1.3, 0.5);
        cal(8, "minecraft:block.portal.ambient", vol, 0.7);
    }
    else if (tur === "ters")
    {
        for (i = 0; i < 5; i++) cal(i * 2, "minecraft:entity.experience_orb.pickup", vol * 0.8, 1.6 - i * 0.22);
    }
    else
    {
        cal(0, "minecraft:ambient.cave", vol * 1.3, 0.7 + Math.random() * 0.4);
        cal(6, "minecraft:block.note.snare", vol * 0.6, 0.6);
    }

    if (guclu === true) cal(10, "minecraft:entity.elder_guardian.curse", 0.45, 1.4);
}
```

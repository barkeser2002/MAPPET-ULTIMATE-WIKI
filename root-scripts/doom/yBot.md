# doom.js — yBot() (satır 2437)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yBot(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.botlar.length > 0)
    {
        if (shiftBasili(p)) botGeriCagir(p, r);
        else bildir(p, "\u00a77Botlar zaten sahada (x" + r.botlar.length + ")");

        return;
    }

    if (!hazir(p, r, y)) return;

    var q = konum(p);
    var yaw = Number(p.getYaw()) * Math.PI / 180;

    for (var j = 0; j < CFG.botSayi; j++)
    {
        // Oyuncunun onunde yarim cember
        var a = yaw + Math.PI / 2 + (CFG.botSayi === 1 ? 0 : (j / (CFG.botSayi - 1) - 0.5) * 2.2);
        var yer = yerAyarla(w, nokta(q.x + Math.cos(a) * 2.2, q.y, q.z + Math.sin(a) * 2.2));
        var b = botUret(p, r, w, yer);

        if (!b) break;

        r.botlar.push(b);

        var m = nokta(yer.x, yer.y + 0.9, yer.z);

        kure(w, RENK.turkuaz, m, 0.9, 16);
        par(w, "fireworksSpark", m.x, m.y, m.z, 10, 0.3, 0.6, 0.3, 0.05);
    }

    if (r.botlar.length === 0)
    {
        p.send(CFG.onek + "\u00a7cDoombot cagrilamadi: '" + CFG.botSablon + "' adli NPC sablonu yok.");

        return;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    ses(w, "block.anvil.place", q, 0.7, 0.6);
    ses(w, "entity.zombie_villager.converted", q, 0.6, 1.4);
}
```

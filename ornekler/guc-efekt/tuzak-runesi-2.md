# Örnek: Tuzak rünü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](tuzak-runesi.md) · [sonraki](tuzak-runesi-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c), x = c.getValue("x");

    if (!p || x === null || String(c.getValue("hand")) === "off" || !tekTik(p)) return;

    c.cancel();         // tıklanan blok açılmasın, eldeki blok konmasın

    var bx = Number(x), by = Number(c.getValue("y")), bz = Number(c.getValue("z"));

    if (doluMu(p.getWorld(), bx, by + 1, bz))
    {
        p.sendActionBar("§cRün için üstü boş bir blok gerekir");
        return;
    }

    var ad = String(p.getName());
    var run = { m: { x: bx + 0.5, y: by + 1.05, z: bz + 0.5 }, bitti: false };

    if (!RUNLER[ad]) RUNLER[ad] = [];

    RUNLER[ad].push(run);

    if (RUNLER[ad].length > AYAR.enCok) sil(ad, RUNLER[ad][0]);

    p.sendActionBar("§5Rün kuruldu §7(" + RUNLER[ad].length + "/" + AYAR.enCok + ")");
    p.playSound("minecraft:block.enchantment_table.use", run.m.x, run.m.y, run.m.z, 0.6, 0.7);

    bekle(c, ad, run, 0);
}

function sil(ad, run)
{
    run.bitti = true;
    RUNLER[ad] = RUNLER[ad].filter(function (r) { return r !== run; });
}

function bekle(c, ad, run, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (run.bitti) return;

    if (!p || tick > AYAR.omur * 20)
    {
        sil(ad, run);
        return;
    }

    var w = c.getWorld();

    if (tick % 12 === 0) goster(w, p, run.m, tick);

    if (tick >= AYAR.kurulma)
    {
        var basan = canlilar(w, run.m, AYAR.yaricap + 2, p).filter(function (e) { return basiyor(e, run.m); })[0];

        if (basan)
        {
            sil(ad, run);
            yakala(c, w, p, basan, run.m);
            return;
        }
    }

    c.scheduleScript(3, function (ctx) { bekle(ctx, ad, run, tick + 4); });
}
```

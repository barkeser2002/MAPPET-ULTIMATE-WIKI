# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yorunge-bicaklari.md) · [sonraki](yorunge-bicaklari-3.md)

```javascript
function don(c, ad, set, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0 || set.kalan <= 0 || tick >= AYAR.sure * 20)
    {
        delete SETLER[ad];

        if (p) p.sendActionBar("§7Bıçaklar söndü");

        return;
    }

    var w = p.getWorld(), m = p.getPosition();

    for (var i = 0; i < set.kalan; i++)
    {
        // kalan bıçaklar çembere yeniden eşit dağılır
        var a = tick * AYAR.donus + i / set.kalan * Math.PI * 2;

        bicakCiz(w, m, a, m.y + 1 + Math.sin(tick * 0.1 + i) * 0.25);
    }

    if (tick % 2 === 0) kes(w, p, m, set, tick);

    c.scheduleScript(0, function (ctx) { don(ctx, ad, set, tick + 1); });
}

// Yörüngeye teğet duran kısa bir çizgi
function bicakCiz(w, m, a, y)
{
    for (var k = -1; k <= 1; k++)
    {
        var b = a + k * 0.14, r = AYAR.yaricap - Math.abs(k) * 0.1;

        toz(w, { x: m.x + Math.cos(b) * r, y: y, z: m.z + Math.sin(b) * r }, RENK);
    }
}

function kes(w, p, m, set, tick)
{
    var liste = canlilar(w, m, AYAR.yaricap + 0.8, p);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], pos = e.getPosition(), kimlik = String(e.getUniqueId());
        var dx = pos.x - m.x, dz = pos.z - m.z;

        if (Math.sqrt(dx * dx + dz * dz) < AYAR.yaricap - 1.2) continue;       // içeride, bıçak değmez
        if (tick < (set.bagisik[kimlik] || 0)) continue;                       // az önce kesildi
        if (!bicakVar(Math.atan2(dz, dx), set.kalan, tick)) continue;

        set.bagisik[kimlik] = tick + 10;
        e.damageAs(p, AYAR.temas);
        savur(e, m, 0.35, 0.15);
        fx(w, "crit", govde(e), 8, 0.2, 0.2);
        ses(w, "entity.player.attack.sweep", pos, 0.6, 1.5);
    }
}
```

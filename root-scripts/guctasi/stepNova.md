# guctasi.js — stepNova() (satır 725)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](stepNova-2.md)

```javascript
function stepNova(c, st, cf, pl, P, uid)
{
    if (!P.nv) return;

    var N = P.nv;
    var w = pl.getWorld();
    var p = pl.getPosition();
    var i;

    N.t++;

    if (N.t < NOVA_CHARGE)
    {
        // cevreden icine akan guc
        var r = 8 * (1 - N.t / NOVA_CHARGE) + 0.8;

        for (i = 0; i < 14; i++)
        {
            var an = N.t * 0.3 + i * (Math.PI * 2 / 14);
            var yy = Math.sin(N.t * 0.2 + i) * r * 0.6;

            w.spawnParticles(ptype(PURPLE), true, p.x + Math.cos(an) * r, p.y + 1 + yy, p.z + Math.sin(an) * r, 1, 0, 0, 0, 0);
        }

        shell(w, p.x, p.y + 1, p.z, 0.8 + N.t / NOVA_CHARGE * 1.2, 20, "witchMagic");

        if (N.t % 10 === 0)
        {
            snd(w, "minecraft:block.portal.ambient", p.x, p.y, p.z, 1.0, 0.5 + N.t / NOVA_CHARGE * 1.2);
            abar(pl, mappet.style("light_purple", "bold") + "NOVA \u015farj oluyor  " + Math.round(N.t / NOVA_CHARGE * 100) + "%");
        }

        return;
    }

    // patlama
    var R = N.R;
    var list = w.getEntities(p.x, p.y + 1, p.z, R);
    var hits = 0;

    for (i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!livingOk(e, cf, uid)) continue;

        var ep = e.getPosition();
        var dx = ep.x - p.x, dz = ep.z - p.z;
        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var d = Math.sqrt(dx * dx + (ep.y + 1 - p.y - 1) * (ep.y + 1 - p.y - 1) + dz * dz);
        var f = clamp(1 - d / R, 0, 1);

        hurt(pl, e, CFG.novaHasar * (0.3 + 0.7 * f), cf);
        launch(e, dx / hd * (1.0 + 2.4 * f), 0.9 + 1.1 * f, dz / hd * (1.0 + 2.4 * f));
        hits++;
    }
```

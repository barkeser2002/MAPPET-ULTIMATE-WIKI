# guctasi.js — stepOverdrive() (satır 661)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function stepOverdrive(c, st, cf, pl, P, uid, set, tn)
{
    if (!P.ov) return;

    var p = pl.getPosition();
    var w = pl.getWorld();
    var a = tn * 0.4;

    for (var k = 0; k < 3; k++)
    {
        var an = a + k * 2.094;

        w.spawnParticles(ptype(PURPLE), true, p.x + Math.cos(an) * 0.9, p.y + 0.2 + ((tn + k * 7) % 20) * 0.1, p.z + Math.sin(an) * 0.9, 1, 0, 0.02, 0, 0.01);
    }

    if (tn % 20 === 0)
    {
        if (!spend(st, cf, uid, cf.cost.ov))
        {
            P.ov = 0;
            ovRemove(pl);
            abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 enerjisi t\u00fckendi: a\u015f\u0131r\u0131 y\u00fckleme kapand\u0131.");

            return;
        }

        ovApply(pl, set.ovL);
        w.spawnParticles(ptype("portal"), true, p.x, p.y + 1, p.z, 20, 0.5, 0.8, 0.5, 0.4);
        abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 Ta\u015f\u0131  " + mappet.style("gray") + "\u2022 Enerji " + enLeft(st, cf, uid) + (P.bm > 0 ? "  \u2022 I\u015f\u0131n" : ""));
    }
}
```

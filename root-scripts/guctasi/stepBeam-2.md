# guctasi.js — stepBeam() (satır 474)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](stepBeam.md)

```javascript
                if (segDist(ep.x, ep.y + 1, ep.z, ox, oy, oz, ex, ey, ez) <= 1.8)
                {
                    hurt(pl, e, CFG.isinHasar, cf);
                    launch(e, a.lx * 0.55, a.ly * 0.55 + 0.15, a.lz * 0.55);
                    w.spawnParticles(ptype("largeexplode"), true, ep.x, ep.y + 1, ep.z, 1, 0, 0, 0, 0);
                }
            }
        }
    }

    if (P.t % 6 === 0)
    {
        snd(w, "minecraft:entity.generic.explode", ex, ey, ez, 0.6, 1.4);

        if (cf.arazi && a.kind === "block")
        {
            try { w.explode(pl, a.x, a.y, a.z, 2.2, false, true); } catch (e2) {}
        }
    }

    if (P.t % 10 === 0) snd(w, "minecraft:block.portal.ambient", ox, oy, oz, 0.7, 0.6);

    if (P.t % 20 === 0 && P.bm > 0 && !spend(st, cf, uid, cf.cost.bm))
    {
        P.bm = 0;
        abar(pl, mappet.style("light_purple", "bold") + "G\u00fc\u00e7 enerjisi t\u00fckendi: \u0131\u015f\u0131n kesildi.");
    }
}
```

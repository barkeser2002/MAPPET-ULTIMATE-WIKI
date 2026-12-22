# spawn.js — irAdim() (satır 892)

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](irAdim-2.md)

```javascript
                var uid = String(h.getUniqueId());

                if (vurulan[uid]) continue;

                vurulan[uid] = 1;

                var v = hasarVer(p, h, AYAR.hasarIsin[ayar.dmg], ayar, st);

                istat(st, "hs_st_hasar", v);
                yak(h, 3, ayar);

                var hpos = h.getPosition();

                par(w, "crit", hpos.x, hpos.y + 1, hpos.z, 6, 0.3, 0.5, 0.3, 0.4);
                par(w, "flame", hpos.x, hpos.y + 1, hpos.z, 5, 0.3, 0.5, 0.3, 0.05);
            }
        }
    }

    return true;
}
```

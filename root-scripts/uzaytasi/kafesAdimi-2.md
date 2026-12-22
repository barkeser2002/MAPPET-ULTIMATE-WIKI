# uzaytasi.js — kafesAdimi() (satır 1370)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kafesAdimi.md)

```javascript
                    e.setPosition(cx + dx * f, cy + dy * f - 0.9, cz + dz * f);
                    parcacik(w, "portal", q.x, q.y + 1, q.z, 8, 0.2, 0.4, 0.2, 0.4);
                }
            }
        }
        else
        {
            // KALKAN: sahibi dışındaki herkes dışarı itilir
            var yakin = liste(w.getEntities(cx, cy, cz, r));

            for (k = 0; k < yakin.length; k++)
            {
                var e2 = yakin[k];

                if (!e2 || !e2.isLivingBase()) continue;
                if (e2.isPlayer() && lc(e2.getName()) === lc(sahip)) continue;
                if (korumaliMi(c, e2)) continue;

                var q2 = e2.getPosition();
                var ex = q2.x - cx, ez = q2.z - cz;
                var eu = Math.max(0.5, Math.sqrt(ex * ex + ez * ez));
                var disR = r + 1.2;

                e2.setPosition(cx + ex / eu * disR, q2.y, cz + ez / eu * disR);
                parcacik(w, "portal", q2.x, q2.y + 1, q2.z, 8, 0.2, 0.4, 0.2, 0.4);
            }
        }
    }
}
```

# amasyalihile.js — tick() (satır 276)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tick.md)

```javascript
            if (due(name, "aura", now, interval))
            {
                var ray = p.rayTrace(num(st, "reach", 4));

                if (ray.isEntity())
                {
                    var target = ray.getEntity();

                    if (target.isLivingBase())
                    {
                        target.damageWithItemsAs(p);
                        p.swingArm();
                    }
                }
            }
        }

        // Wallhack (Glowing efekti)
        if (on(st, "glow") && due(name, "glow", now, 20))
        {
            var pot = mappet.getPotion("glowing");
            var near = p.getWorld().getEntities(pos.x, pos.y, pos.z, num(st, "range", 32));
            var mobs = on(st, "glowmobs");

            for (var j = 0; j < near.size(); j++)
            {
                var e = near.get(j);

                if (e.isSame(p) || !e.isLivingBase()) continue;

                if (e.isPlayer() || mobs) e.applyPotion(pot, 60, 0, false);
            }
        }

        // Radar (sadece sana gorunur)
        if (on(st, "radar") && due(name, "radar", now, 5))
        {
            p.sendActionBar(radarText(p, pos, num(st, "range", 32)));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("NOVA CLIENT hata: " + err);

        return;
    }

    c.scheduleScript("tick", 1);
}
```

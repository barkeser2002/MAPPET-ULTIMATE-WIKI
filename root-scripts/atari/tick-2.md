# atari.js — tick() (satır 757)

[← atari.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tick.md)

```javascript
            if (s.li <= 0)
            {
                s.li = 0;
                s.ph = "over";
                commitHi(p, s);
                sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
            }
            else
            {
                s.ph = "ready";
                stick(s);
                sfx(p, "minecraft:entity.villager.no", 1.0, 0.8);
            }
        }
        else if (s.br.replace(/0/g, "").length === 0)
        {
            // seviye bitti: kalan can basina bonus
            s.sc += 100 * s.li;
            s.ph = "win";
            ev.hud = true;
            ovl = true;
            commitHi(p, s);
            sfx(p, "minecraft:entity.player.levelup", 1.0, 1.0);
        }

        save(name, s);

        var changed = false;

        if (ev.dirty || ovl) { drawDyn(dyn, s); changed = true; }
        if (ev.hud) { drawHud(ctx.get("hud"), s); changed = true; }
        if (ovl) { drawOvl(ctx.get("ovl"), s); changed = true; }
        if (ev.bricks) { drawBricks(ctx.get("bricks"), s); changed = true; }

        if (changed) ctx.sendToPlayer();
    }
    catch (err)
    {
        mappet.getLogger().error("ATARI BREAKOUT hata: " + err);

        return;
    }

    if (s.ph === "ready" || s.ph === "play") c.scheduleScript("tick", 1);
}
```

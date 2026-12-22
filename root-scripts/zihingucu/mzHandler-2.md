# zihingucu.js — mzHandler() (satır 1927)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](mzHandler.md) · [sonraki](mzHandler-3.md)

```javascript
            for (var i = 0; i < dots.length; i++)
            {
                var dd = Math.sqrt(Math.pow(dots[i].x - bx, 2) + Math.pow(dots[i].y - by, 2));

                if (dd < bd) { bd = dd; best = dots[i]; }
            }

            if (best) { setSelection(c, p, name, best.uuid, best.name); if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:ui.button.click", p.getPosition().x, p.getPosition().y, p.getPosition().z, 0.5, 1.6); }
        }

        if (ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    else if (id === "mz_list")
    {
        var cs = chosen();
        var cp = cs.length > 0 ? c.getServer().getPlayer(cs) : null;

        setSelection(c, p, name, cp ? String(cp.getUniqueId()) : "", cs);

        if (ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    else if (id === "mz_read")
    {
        var te = chosenEntity();

        if (!te) { p.send(CHAT + "\u00a7cRadardan bir zihin se\u00e7."); return; }

        p.closeUI();
        startRead(c, p, te);
    }
    else if (id === "mz_aim") { p.closeUI(); startRead(c, p, aimEntity(c, p)); }
    else if (id === "mz_stop") { stopRead(c, p); render(c, p, 0); }
    else if (id === "mz_send")
    {
        var s1 = chosen(), txt = "";

        try { txt = String(data.getString("mz_text")); } catch (e2) {}

        if (s1.length === 0) { p.send(CHAT + "\u00a7cAl\u0131c\u0131 se\u00e7."); return; }

        var rp = c.getServer().getPlayer(s1);

        setSelection(c, p, name, rp ? String(rp.getUniqueId()) : "", s1);
        sendThought(c, p, s1, txt);
    }
    else if (id === "mz_all")
    {
        var txt2 = "";
```

# Tetris.js — tick() (satır 898)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function tick(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nm = c.getValue("ttName");

        if (nm) p = c.getServer().getPlayer(nm);
    }

    if (!p) return;

    var name = String(p.getName());
    var s = load(name);

    if (!s) return;

    var ctx = p.getUIContext();
    var dyn = ctx ? ctx.get("dyn") : null;

    // ekran kapandiysa oyunu duraklat ve donguyu durdur
    if (!ctx || ctx.isClosed() || !dyn)
    {
        if (s.ph === "play" || s.ph === "clear")
        {
            s.pp = s.ph;
            s.ph = "pause";
        }

        commitHi(p, s);
        save(name, s);

        return;
    }

    if (s.ph !== "play" && s.ph !== "clear") return;

    try
    {
        var ev = {};
        var phBefore = s.ph;

        mappet.set("tt.beat." + name, p.getWorld().getTotalTime());
        advance(s, ev);

        afterEvents(p, s, ev);

        if (s.ph === "over") commitHi(p, s);

        save(name, s);

        var phChanged = (s.ph !== phBefore) || ev.over;

        // parca hic oynamadiysa ve flas yoksa hicbir sey gonderme
        if (ev.moved || ev.flash || ev.clear || ev.board || ev.side || ev.hud || phChanged)
        {
            refresh(ctx, s, ev, phChanged);
            ctx.sendToPlayer();
        }
    }
    catch (err)
    {
        mappet.getLogger().error("TETRIS hata: " + err);

        return;
    }

    if (s.ph === "play" || s.ph === "clear") c.scheduleScript("tick", LOOP);
}
```

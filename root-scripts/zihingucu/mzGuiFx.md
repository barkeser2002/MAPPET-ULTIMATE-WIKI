# zihingucu.js — mzGuiFx() (satır 1885)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function mzGuiFx(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var G = jget("mz.gfx." + name);

    if (!G || String(G.tok) !== String(c.getValue("mzGTok"))) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mz_fx")) return;

    G.ph = (G.ph || 0) + 1;
    jset("mz.gfx." + name, G);

    var tab = Math.round(Number(mappet.get("mz.tab." + name) || 0));

    try
    {
        drawGuiFx(ctx.get("mz_fx"), G.ph, tab, c, p);

        if (G.ph % 3 === 0 && ctx.get("mz_dyn")) drawDyn(ctx.get("mz_dyn"), c, p, jget("mz.loop." + name));
    }
    catch (err)
    {
        mappet.getLogger().error("ZIHIN GUCU panel hata: " + err);
    }

    ctx.sendToPlayer();

    c.scheduleScript("mzGuiFx", 3);
}
```

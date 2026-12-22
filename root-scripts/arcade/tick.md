# arcade.js — tick() (satır 4119)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zamanlayicili oyun dongusu (Breakout / Tetris)
function tick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var gid = String(c.getValue("arcGame"));
    var tok = String(c.getValue("arcTok"));
    var L = jget("arc.loop." + name);

    if (!L || String(L.tok) !== tok || L.g !== gid) return;

    var g = G[gid];
    var keep = false;

    if (g && g.tick && curGame(p) === gid)
    {
        try { keep = g.tick(c, p, p.getUIContext()) === true; }
        catch (err) { mappet.getLogger().error("ARCADE tick hata (" + gid + "): " + err); keep = false; }
    }

    L = jget("arc.loop." + name);

    if (!L || String(L.tok) !== tok) return;

    if (keep)
    {
        L.t = worldTime(p);
        jset("arc.loop." + name, L);
        c.scheduleScript("tick", g.period);
    }
    else
    {
        L.g = "";
        jset("arc.loop." + name, L);
    }
}
```

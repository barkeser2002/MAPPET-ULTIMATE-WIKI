# thanosay.js — tick() (satır 688)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function tick(c)
{
    var act = actGet();

    if (act.length === 0) return;

    var st = S(c);
    var cf = cfgGet(st);

    mappet.set(NS + "beat", nowMs());

    for (var i = 0; i < act.length; i++)
    {
        var M = moonGet(act[i]);

        if (!M) { moonDel(act[i]); continue; }

        var pl = onlineByUid(c, act[i]);

        if (!pl) { moonDel(act[i]); continue; }

        var keep = false;

        try
        {
            keep = stepMoon(c, cf, M, pl);
        }
        catch (err)
        {
            mappet.getLogger().error("AY ad\u0131m hatas\u0131: " + err);
        }

        if (keep) moonSet(M);
        else moonDel(act[i]);
    }

    c.scheduleScript("tick", 1);
}
```

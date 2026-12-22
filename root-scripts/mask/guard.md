# mask.js — guard() (satır 242)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gozcu dongu: maskeli kisileri Grand Master'dan gizler
function guard(c)
{
    var st = S(c);
    var cf = cfgGet(st);
    var list = c.getServer().getAllPlayers();
    var gms = [], masked = [];
    var i, j;

    mappet.set(NS + "beat", nowMs());

    for (i = 0; i < list.size(); i++)
    {
        var pl = list.get(i);

        if (isGM(cf, String(pl.getName()))) gms.push(pl);
        else if (wearsMask(pl)) masked.push(pl);
    }

    try
    {
        if (cf.hideMode !== "off" && gms.length > 0 && masked.length > 0)
        {
            for (i = 0; i < gms.length; i++)
            {
                var gm = gms[i];
                var seen = false;

                for (j = 0; j < masked.length; j++)
                {
                    var mk = masked[j];

                    if (!sameWorld(gm, mk) || dist(gm.getPosition(), mk.getPosition()) > cf.range) continue;

                    if (cf.hideMode === "invis" || cf.hideMode === "both") applyFx(mk, "invisibility", 25, 0);

                    if ((cf.hideMode === "blind" || cf.hideMode === "both") && inView(gm, mk, cf.cone)) seen = true;
                }

                if (seen)
                {
                    applyFx(gm, "blindness", 30, 0);

                    var key = NS + "msg." + gm.getName();

                    if (nowMs() - gnum(key) > 4000)
                    {
                        mappet.set(key, nowMs());
                        gm.sendActionBar(mappet.style("dark_purple") + "Birinin varl\u0131\u011f\u0131n\u0131 hissediyorsun ama g\u00f6zlerin onu g\u00f6remiyor...");
                    }
                }
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("MASKE g\u00f6zc\u00fc hatas\u0131: " + err);
    }

    c.scheduleScript("guard", gms.length > 0 ? 5 : 20);
}
```

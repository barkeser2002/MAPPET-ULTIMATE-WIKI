# athenaarena.js — watch() (satır 1332)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function watch(c)
{
    var name = c.getValue("arName");
    var p = c.getServer().getPlayer(name);

    if (!p) return;

    name = String(name);

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mk")) return;

    var v = getView(name);

    if (!v.on) return;

    var st = S(c);
    var uid = String(p.getUniqueId());
    var again = false;

    mappet.set(NS + "wbeat." + name, p.getWorld().getTotalTime());

    try
    {
        if (v.pg === "battle")
        {
            var B = v.spec ? jget(st, NS + "b." + v.bid, null) : curBattle(st, uid);

            if (!B || B.v !== v.seenV || timeoutEligible(B, uid, nowMs()) !== v.seenTO) again = true;
        }
        else if (gnum(NS + "ev." + uid) !== v.seenEv) again = true;

        if (again) render(c, p);
    }
    catch (err)
    {
        mappet.getLogger().error("ARENA watch hatas\u0131: " + err);

        return;
    }

    c.scheduleScript("watch", 20);
}
```

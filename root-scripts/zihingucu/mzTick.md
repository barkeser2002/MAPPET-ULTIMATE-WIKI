# zihingucu.js — mzTick() (satır 932)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function mzTick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var L = jget("mz.loop." + name);

    if (!L || String(L.tok) !== String(c.getValue("mzTok"))) return;

    if (p.getHp() <= 0)
    {
        if (L.read) readersRemove(L.read.tname, name, worldTime(p));

        L.read = null;
        L.run = false;
        jset("mz.loop." + name, L);

        return;
    }

    L.age = (L.age || 0) + 2;
    L.t = worldTime(p);

    var any = false;

    try
    {
        if (shieldOn(p))
        {
            focusSync(p);

            if (shieldOn(p))
            {
                any = true;

                if (L.age % 4 === 0) shieldAura(p, L.age);
            }
        }

        if (L.read && readStep(c, p, L)) any = true;

        // zihin bagi: partner cevrimiciyse surekli his
        var partner = bondPartner(c, p);

        if (partner)
        {
            any = true;

            if (!L.read && L.age % 20 === 0) p.sendActionBar(bondLine(c, p));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("ZIHIN GUCU hata: " + err);
    }

    if (!any) { L.run = false; jset("mz.loop." + name, L); return; }

    jset("mz.loop." + name, L);

    // panel aciksa yazilari tazele
    if (L.age % 10 === 0)
    {
        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && ctx.get("mz_dyn"))
        {
            drawDyn(ctx.get("mz_dyn"), c, p, L);
            ctx.sendToPlayer();
        }
    }

    c.scheduleScript("mzTick", 2);
}
```

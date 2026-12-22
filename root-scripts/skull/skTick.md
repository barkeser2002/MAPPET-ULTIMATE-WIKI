# skull.js — skTick() (satır 571)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// zamanlayici: her 2 tick
function skTick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var L = jget("sk.loop." + name);

    if (!L || String(L.tok) !== String(c.getValue("skTok"))) return;

    if (!isOn(p) || p.getHp() <= 0)
    {
        p.getStates().setNumber("sk.on", 0);
        L.run = false;
        jset("sk.loop." + name, L);

        return;
    }

    try { step(c, p, L); }
    catch (err) { mappet.getLogger().error("KURU KAFALAR hata: " + err); }

    jset("sk.loop." + name, L);

    // panel aciksa durum yazilarini tazele
    if (L.age % 10 === 0)
    {
        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && ctx.get("sk_dyn"))
        {
            drawDyn(ctx.get("sk_dyn"), p, L);
            ctx.sendToPlayer();
        }
    }

    c.scheduleScript("skTick", 2);
}
```

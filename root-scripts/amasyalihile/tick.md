# amasyalihile.js — tick() (satır 276)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tick-2.md)

```javascript
function tick(c)
{
    var name = c.getValue("hxName");
    var p = c.getServer().getPlayer(name);

    if (!p) return;

    var st = p.getStates();

    if (!anyOn(st)) return;

    try
    {
        var now = p.getWorld().getTotalTime();
        var pos = p.getPosition();

        mappet.set("hx.beat." + name, now);

        // her 40 tick: ucus/hiz ayarini koru (olum, boyut degisimi vs.)
        if (due(name, "maintain", now, 40))
        {
            if (on(st, "fly"))
            {
                p.setFlyingEnabled(true);
                p.setFlySpeed(0.05 * num(st, "flyspeed", 2));
            }

            if (on(st, "speed")) p.setWalkSpeed(0.1 * num(st, "walkspeed", 1.5));
        }

        // NoFall
        if (on(st, "nofall")) p.setFallDistance(0);

        // Gece gorusu (yanip sonmesin diye 400 tick'lik efekt, 100'de bir yenile)
        if (on(st, "nightvision") && due(name, "nv", now, 100))
        {
            p.applyPotion(mappet.getPotion("night_vision"), 400, 0, false);
        }

        // Item miknatisi
        if (on(st, "magnet") && due(name, "magnet", now, 4))
        {
            var items = p.getWorld().getEntities(pos.x, pos.y, pos.z, 6);

            for (var i = 0; i < items.size(); i++)
            {
                var it = items.get(i);

                if (it.isItem())
                {
                    it.setPickupDelay(0);
                    it.setPosition(pos.x, pos.y, pos.z);
                }
            }
        }

        // AutoClicker: baktigin canliya CPS hizinda vurur
        if (on(st, "aura"))
        {
            var interval = Math.max(1, Math.round(20 / num(st, "cps", 8)));
```

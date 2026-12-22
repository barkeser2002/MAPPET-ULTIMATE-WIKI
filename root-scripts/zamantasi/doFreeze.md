# zamantasi.js — doFreeze() (satır 559)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doFreeze-2.md)

```javascript
// ---------------------------------------------------------------------
//  ZAMANI DURDUR
// ---------------------------------------------------------------------
function doFreeze(c, s, st)
{
    var R = Math.min(st.rad, radiusCap(st));
    var dur = Math.min(st.dur, durCap(st));
    var cost = 25 + R * 2 + dur;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();
    var base = "@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z) + ",r=" + R;
    var entries = [];
    var living = 0, projs = 0;
    var list = toArr(c.getServer().getEntities(base + "]"));

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (!allowedEntity(s, st, e)) continue;

        var pos = e.getPosition();
        var pl = e.isPlayer();
        var en = { kind: "living", e: e, player: pl, name: e.getName(), x: pos.x, y: pos.y, z: pos.z, ai: pl ? true : e.isAIEnabled() };

        if (pl)
        {
            e.lockPosition(pos.x, pos.y, pos.z);
            e.lockRotation(e.getYaw(), e.getPitch(), e.getYawHead());
            e.executeCommand("effect @s resistance " + (dur + 1) + " 4 true");
            title(e, "ZAMAN DURDU", "Hareket edemiyorsun...", "green");
        }
        else
        {
            if (en.ai) e.setAIEnabled(false);

            e.lockPosition(pos.x, pos.y, pos.z);
        }

        entries.push(en);
        living++;
    }

    for (var t = 0; t < PROJECTILES.length; t++)
    {
        var pl2 = toArr(c.getServer().getEntities("@e[x=" + Math.floor(p.x) + ",y=" + Math.floor(p.y) + ",z=" + Math.floor(p.z)
            + ",r=" + R + ",type=" + PROJECTILES[t] + "]"));
```

# teknolojiamasyali.js — robotStep() (satır 851)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](robotStep-2.md)

```javascript
function robotStep(c, owner, st, me)
{
    if (st.robots.length === 0) return;

    var mp = me.getPosition();
    var enemies = [];

    for (var n in PL)
    {
        if (n !== owner && !st.allies[n] && st.opts.players) enemies.push(PL[n]);
    }

    var yaw = me.getYaw() * 0.017453;
    var fwx = -Math.sin(yaw), fwz = Math.cos(yaw);
    var rtx = Math.cos(yaw), rtz = Math.sin(yaw);

    for (var i = st.robots.length - 1; i >= 0; i--)
    {
        var r = st.robots[i];

        if (r.e.getHp() <= 0) { st.robots.splice(i, 1); continue; }
        if (r.mode === "off") continue;

        var sp = r.e.getPosition();

        // gözler: cyan sensör ışığı
        if (gt % 12 === 0) pc(r.e, sp.x, sp.y + 1.6, sp.z, r.turbo ? C_MAG : C_CYAN);

        if (r.turbo && gt % 24 === 0)
        {
            r.e.executeCommand("effect @s speed 2 2 true");
            r.e.executeCommand("effect @s strength 2 1 true");
        }

        var aggro = r.mode === "hold" ? AGGRO_HOLD : (r.mode === "attack" ? AGGRO_ATTACK : AGGRO_FOLLOW);
        var tgt = null;
        var bd = aggro * aggro;

        for (var e = 0; e < enemies.length; e++)
        {
            if (enemies[e].getDimension() !== r.e.getDimension()) continue;

            var ep = enemies[e].getPosition();
            var dd = (ep.x - sp.x) * (ep.x - sp.x) + (ep.y - sp.y) * (ep.y - sp.y) + (ep.z - sp.z) * (ep.z - sp.z);

            if (dd < bd) { bd = dd; tgt = enemies[e]; }
        }

        if (tgt !== null) { r.e.setTarget(tgt); continue; }

        var cur = r.e.getTarget();
```

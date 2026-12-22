# knullarmy.js — think() (satır 829)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](think-2.md)

```javascript
// ---------------------------------------------------------------------
//  ORDU YAPAY ZEKÂSI
// ---------------------------------------------------------------------
function think(owner, a, ents, soldiers)
{
    var me = ents[owner];
    var mp = me.getPosition();
    var enemies = [];

    for (var n in ents)
    {
        if (n !== owner && !a.allies[n]) enemies.push(ents[n]);
    }

    var focus = (a.focus && ents[a.focus] && !a.allies[a.focus]) ? ents[a.focus] : null;
    var aggro = a.mode === "hold" ? AGGRO_HOLD : (a.mode === "charge" ? AGGRO_CHARGE : AGGRO_FOLLOW);

    var yaw = me.getYaw() * 0.017453;
    var fwx = -Math.sin(yaw), fwz = Math.cos(yaw);
    var rtx = Math.cos(yaw), rtz = Math.sin(yaw);

    for (var i = 0; i < soldiers.length; i++)
    {
        var s = soldiers[i];

        if (s.getTicks() > LIFETIME)
        {
            fade(s);
            continue;
        }

        soldierFx(s);

        var sp = s.getPosition();
        var tgt = null;
        var bd = aggro * aggro;

        if (focus !== null && focus.getDimension() === s.getDimension())
        {
            tgt = focus;
        }
        else
        {
            for (var e = 0; e < enemies.length; e++)
            {
                if (enemies[e].getDimension() !== s.getDimension()) continue;

                var d = dist2(enemies[e].getPosition(), sp);

                if (d < bd) { bd = d; tgt = enemies[e]; }
            }
        }

        if (tgt !== null)
        {
            s.setTarget(tgt);
            continue;
        }

        // düşman yok: müttefiki/komutanı hedef almışsa bırak
        var cur = s.getTarget();
```

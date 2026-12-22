# knullarmy.js — dragonStep() (satır 636)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dragonStep-2.md)

```javascript
function dragonStep(c, owner, d, me)
{
    d.t++;

    var t = d.t;
    var mp = me.getPosition();
    var ang = t * 0.09;
    var H = 15;

    if (t === 1 || t === 35)
    {
        asnd(c, "entity.enderdragon.growl", mp.x, mp.y + H, mp.z, 4.0, 0.7);
    }

    // gövde ve kuyruk
    for (var i = 0; i <= 12; i++)
    {
        var p = dragonPoint(mp.x, mp.y, mp.z, ang - i * 0.075, H, Math.sin(t * 0.2 - i * 0.5) * 1.2);

        if (i === 0)
        {
            ap(c, "largesmoke", p.x, p.y, p.z, 0, 0, 0, 0.01, 2);
            acfx(c, p.x, p.y + 0.3, p.z, C_WHITE);
            acfx(c, p.x + 0.4, p.y + 0.3, p.z, C_RED);
        }
        else
        {
            ap(c, "largesmoke", p.x, p.y, p.z, 0, 0, 0, 0.01, 1);
            if (i <= 3) acfx(c, p.x, p.y + 0.4, p.z, C_RED);
        }
    }

    // kanatlar (3. ve 4. omurdan)
    for (var seg = 3; seg <= 4; seg++)
    {
        var base = dragonPoint(mp.x, mp.y, mp.z, ang - seg * 0.075, H, Math.sin(t * 0.2 - seg * 0.5) * 1.2);
        var rx = Math.cos(ang - seg * 0.075), rz = Math.sin(ang - seg * 0.075);       // radyal
        var tx = -rz, tz = rx;                                                         // teğet

        for (var side = -1; side <= 1; side += 2)
        {
            for (var w = 1; w <= 4; w++)
            {
                var flap = Math.sin(t * 0.35) * w * 0.7 + w * 0.2;

                acfx(c, base.x + rx * side * w * 1.4 - tx * w * 0.6, base.y + flap, base.z + rz * side * w * 1.4 - tz * w * 0.6,
                    w === 4 ? C_RED : C_BLACK);
            }
        }
    }
```

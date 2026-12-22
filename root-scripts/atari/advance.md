# atari.js — advance() (satır 329)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function advance(s, ev)
{
    var px0 = s.px;
    var w = pw(s);

    s.fr++;

    // raket
    s.px = clamp(s.px + s.pv, 0, FW - w);

    if (s.px <= 0 || s.px >= FW - w) s.pv = 0;

    s.pv *= FRICTION;

    if (Math.abs(s.pv) < 0.05) s.pv = 0;

    // guc suresi
    if (s.we > 0) { s.we--; if (s.we === 0) { ev.hud = true; s.px = clamp(s.px, 0, FW - PADW); } }
    if (s.se > 0) { s.se--; if (s.se === 0) ev.hud = true; }
    if (s.fl > 0) s.fl--;

    // parcaciklar
    var keep = [];

    for (var i = 0; i < s.pts.length; i++)
    {
        var q = s.pts[i];

        q.x += q.vx;
        q.y += q.vy;
        q.vy += 0.12;
        q.life--;

        if (q.life > 0) keep.push(q);
    }

    s.pts = keep;

    // guc kapsulleri
    var pk = [];

    for (var j = 0; j < s.pu.length; j++)
    {
        var u = s.pu[j];

        u.y += 1.3;

        if (u.y + 4 >= PADY && u.y <= PADY + PADH && u.x + 7 >= s.px && u.x - 7 <= s.px + pw(s))
        {
            applyPower(s, u.t, ev);
            continue;
        }

        if (u.y < FH) pk.push(u);
    }

    s.pu = pk;

    if (s.ph === "ready")
    {
        s.bx = s.px + pw(s) / 2 - BALL / 2;
        s.by = PADY - BALL;
    }
    else
    {
        // top izi
        s.tr.push([s.bx, s.by]);

        if (s.tr.length > 3) s.tr.shift();

        physics(s, ev);
        normalize(s);
    }

    var nowDirty = (s.ph === "play") || s.px !== px0 || s.pts.length > 0 || s.pu.length > 0 || s.fl > 0;

    ev.dirty = nowDirty || s.dd === 1;
    s.dd = nowDirty ? 1 : 0;
}
```

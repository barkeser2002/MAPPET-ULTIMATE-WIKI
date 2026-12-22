# zihingucu.js — shieldAura() (satır 384)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// kalkan etrafinda halka: moda gore renk
function shieldAura(p, tick)
{
    if (pcfg(p, "glow") <= 0) return;

    var pos = p.getPosition(), w = p.getWorld(), T = { dust: ptype("reddust") };
    var f = clamp(focusSync(p) / FOCUS_MAX, 0, 1), m = smode(p);
    var col = m === 0 ? [0.55 + 0.35 * f, 0.15, 0.95] : (m === 1 ? [0.3, 0.9, 0.95] : [0.95, 0.85, 0.3]);

    for (var i = 0; i < 8; i++)
    {
        var a = i * Math.PI / 4 + tick * 0.12;

        part(w, T.dust, pos.x + Math.cos(a) * 0.62, pos.y + 1.95 + Math.sin(tick * 0.2 + i) * 0.04, pos.z + Math.sin(a) * 0.62, col[0], col[1], col[2]);
    }
}
```

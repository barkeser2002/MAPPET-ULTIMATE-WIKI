# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};
Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));
        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};
// radyasyon isareti (uc kanatli)
Pen.prototype.trefoil = function (cx, cy, r, rgb, a)
{
    var d0 = r * 0.2;
    for (var y = -r; y <= r; y++)
    {
        var x0 = null;
        for (var x = -r; x <= r + 1; x++)
        {
            var on = false;
            if (x <= r)
            {
                var d = Math.sqrt(x * x + y * y);
                if (d <= r)
                {
                    if (d <= d0 * 0.8) on = true;
                    else if (d >= d0 * 1.35)
                    {
                        var ang = Math.atan2(y, x) * 180 / Math.PI;
                        for (var k = 0; k < 3; k++)
                        {
                            var c0 = -90 + k * 120;
                            var df = Math.abs(((ang - c0 + 540) % 360) - 180);
                            if (df <= 30) { on = true; break; }
                        }
                    }
                }
            }
            if (on && x0 === null) x0 = x;
            if (!on && x0 !== null) { this.rect(cx + x0, cy + y, x - x0, 1, rgb, a); x0 = null; }
        }
    }
};
// besgen yildiz
Pen.prototype.yildiz = function (cx, cy, R, rgb, a)
{
    for (var y = -R; y <= R; y++)
    {
        var x0 = null;
        for (var x = -R; x <= R + 1; x++)
        {
            var on = false;
            if (x <= R)
```

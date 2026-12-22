# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    var fw = Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1)));
    if (fw > 0) this.grad(x + 1, y + 1, fw, h - 2, top, bot === undefined ? top : bot);
};
Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];
    this.rect(x, y + h, w, 1, 0x000000, 0x90);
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
// iki nokta aras\u0131 kal\u0131n \u00e7izgi
Pen.prototype.hat = function (x1, y1, x2, y2, rgb, kal, a)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(1, Math.round(Math.sqrt(dx * dx + dy * dy)));
    for (var i = 0; i <= n; i++) this.rect(Math.round(x1 + dx * i / n), Math.round(y1 + dy * i / n), kal, kal, rgb, a);
};
// yarasa kanad\u0131 (yon: -1 sol, +1 sa\u011f); omuz (ox,oy)
Pen.prototype.kanat = function (ox, oy, yon, W0, pay)
{
    var i, dx;
    for (dx = 0; dx < W0; dx += 2)
    {
        var f = dx / W0;
        var top = -50 * Math.sin(f * Math.PI / 2) * pay;
        var bot = (-50 + 84 * Math.pow(1 - f, 1.4)) * pay + Math.abs(Math.sin(f * Math.PI * 3)) * 5;
        var x = yon > 0 ? ox + dx : ox - dx - 2;
        if (bot - top < 2) continue;
        this.grad(x, oy + top, 2, bot - top, mixc(TH.red, 0x000000, 0.25), TH.dark);
    }
    // kemikler
    var tips = [[0.95, -46], [0.88, -14], [0.7, 14], [0.4, 30]];
```

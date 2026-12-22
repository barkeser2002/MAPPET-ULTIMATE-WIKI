# kaosparcalama.js — üst seviye kod

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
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
// iki nokta aras\u0131 noktal\u0131 \u00e7izgi
Pen.prototype.hat = function (x1, y1, x2, y2, rgb, a, adim)
{
    var dx = x2 - x1, dy = y2 - y1;
    var n = Math.max(1, Math.round(Math.sqrt(dx * dx + dy * dy) / (adim || 3)));
    for (var i = 0; i <= n; i++) this.rect(Math.round(x1 + dx * i / n), Math.round(y1 + dy * i / n), 1, 1, rgb, a);
};
// Wanda'n\u0131n kaos sembol\u00fc: halka + alt\u0131gen y\u0131ld\u0131z
Pen.prototype.muhur = function (cx, cy, r, rgb, a)
{
    var i, k;
    for (i = 0; i < 120; i++)
    {
        var an = i * Math.PI / 60;
        this.rect(cx + Math.round(Math.cos(an) * r), cy + Math.round(Math.sin(an) * r), 1, 1, rgb, a);
    }
    for (k = 0; k < 2; k++)
    {
        var v = [];
        for (i = 0; i < 3; i++)
        {
            var an2 = k * Math.PI / 3 - Math.PI / 2 + i * Math.PI * 2 / 3;
            v.push([cx + Math.cos(an2) * r * 0.92, cy + Math.sin(an2) * r * 0.92]);
        }
        for (i = 0; i < 3; i++) this.hat(v[i][0], v[i][1], v[(i + 1) % 3][0], v[(i + 1) % 3][1], rgb, a, 2);
    }
};
```

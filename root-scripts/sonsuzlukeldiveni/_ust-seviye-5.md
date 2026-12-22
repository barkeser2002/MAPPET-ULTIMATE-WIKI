# sonsuzlukeldiveni.js — üst seviye kod

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};
// ta\u015f: tak\u0131l\u0131ysa parlar, de\u011filse bo\u015f yuva
Pen.prototype.tas = function (cx, cy, r, rgb, acik)
{
    if (acik)
    {
        this.circle(cx, cy, r + 5, rgb, 0x28);
        this.circle(cx, cy, r + 2, rgb, 0x50);
        this.circle(cx, cy, r, mixc(rgb, 0x000000, 0.25), 0xff);
        this.circle(cx, cy, Math.max(1, r - 2), rgb, 0xff);
        this.circle(cx - Math.round(r * 0.3), cy - Math.round(r * 0.3), Math.max(1, Math.round(r * 0.28)), 0xffffff, 0xd0);
    }
    else
    {
        this.circle(cx, cy, r + 1, 0x3a2c10, 0xff);
        this.circle(cx, cy, r, 0x0a0710, 0xff);
        this.circle(cx, cy, Math.max(1, r - 3), mixc(rgb, 0x000000, 0.82), 0xff);
    }
};
Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;
Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);
    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
    if (tip) k.tooltip(tip);
};
Shell.prototype.button = function (id, label, x, y, w, h, style, tip, disabled)
{
    this.face(label, x, y, w, h, style, disabled);
    if (!disabled && id) this.click(id, x, y, w, h, tip);
};
Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);
    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.gold : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a6418 : TH.card2, on ? 0x5a410c : TH.card);
```

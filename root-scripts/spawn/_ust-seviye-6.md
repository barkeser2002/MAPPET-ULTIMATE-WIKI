# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    this.alev(cx - 10, cx + 10, cy + boy / 2, boy, 2.0, 0xffcc40, 0xb8260a);
    this.alev(cx - 5, cx + 5, cy + boy / 2, boy * 0.6, 4.4, 0xfff0a0, 0xff7a1a);
};
Pen.prototype.ikonIsin = function (cx, cy, rgb)
{
    this.rect(cx - 14, cy - 3, 28, 7, rgb, 0x30);
    this.rect(cx - 14, cy - 2, 28, 5, rgb, 0x80);
    this.rect(cx - 14, cy - 1, 28, 3, TH.white);
    this.circle(cx - 14, cy, 5, TH.white, 0xe0);
    this.circle(cx + 15, cy, 4, rgb, 0xc0);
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
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.green : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x1a8a40 : TH.card2, on ? 0x0e5a28 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
```

# amasyalienerjiisini.js — üst seviye kod

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));
        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};
// halka: noktalarla \u00e7izilir
Pen.prototype.ring = function (cx, cy, r, rgb, a, adim)
{
    var step = adim || 3;
    for (var d = 0; d < 360; d += step)
    {
        var an = d * Math.PI / 180;
        this.rect(cx + Math.round(Math.cos(an) * r), cy + Math.round(Math.sin(an) * r), 1, 1, rgb, a);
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
        var col = opts[i].rgb === undefined ? TH.cyan : opts[i].rgb;
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? col : TH.border);
        this.grad(cx, y, cw, 18, on ? mixc(col, 0x000000, 0.55) : TH.card2, on ? mixc(col, 0x000000, 0.75) : TH.card);
        if (opts[i].rgb !== undefined) this.rect(cx + 2, y + 2, 4, 14, col);
        this.text(opts[i].label, cx + cw / 2 + (opts[i].rgb !== undefined ? 2 : 0), y + 5, on ? 0xffffff : TH.dim, 0.5);
```

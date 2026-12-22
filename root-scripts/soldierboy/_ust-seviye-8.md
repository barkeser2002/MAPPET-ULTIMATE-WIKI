# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
    this.rect(x + 4, y + 8, 8, 4, 0xc8cde0, 0xb0);
    this.rect(x, y + 12, 16, 34, 0x1a1f30);
    this.rect(x + 1, y + 13, 14, 32, 0x0c1020);
    this.grad(x + 2, y + 14 + Math.round((1 - seviye) * 28), 12, Math.round(28 * seviye) + 2, parla ? 0x9ad4ff : 0x4a6a8a, parla ? 0x1e5aff : 0x1a2a40);
    this.rect(x + 3, y + 15, 2, 28, 0xffffff, 0x50);
    this.text("V", x + 8, y + 24, 0xffffff, 0.5);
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
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.yellow : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a6a00 : TH.card2, on ? 0x5a4400 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a30 : TH.card2, on ? 0x1f5a22 : TH.card);
```

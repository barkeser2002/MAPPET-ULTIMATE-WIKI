# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
        this.rect(cx + 44, cy + 40, 36, 2, TH.red);
        this.rect(cx + 86, cy + 38, 6, 8, 0x0a0a0c);
        this.circle(cx + 94, cy + 42, 6, TH.green, 0x50);
        this.circle(cx + 94, cy + 42, 3, TH.white, 0xff);
        for (i = 0; i < 3; i++) this.rect(cx + 102 + i * 8, cy + 41, 5, 2, TH.green, 0xc0 - i * 0x40);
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
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.red : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x8a1218 : TH.card2, on ? 0x560a10 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x1e8a44 : TH.card2, on ? 0x126030 : TH.card);
```

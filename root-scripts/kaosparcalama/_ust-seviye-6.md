# kaosparcalama.js — üst seviye kod

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](_ust-seviye-5.md)

```javascript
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
        this.grad(cx, y, cw, 18, on ? 0x8a1228 : TH.card2, on ? 0x560a18 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
        this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
Shell.prototype.toggle = function (id, label, x, y, w, on, tip)
{
    this.rect(x - 1, y - 1, w + 2, 20, on ? TH.green : TH.border);
    this.grad(x, y, w, 18, on ? 0x2f7a58 : TH.card2, on ? 0x1f5a40 : TH.card);
    this.text((on ? "\u2714 " : "\u25cb ") + label, x + w / 2, y + 5, on ? 0xffffff : TH.dim, 0.5);
    this.click(id, x, y, w, 18, tip);
};
var TABLAR = [{ id: "buyu", label: "B\u00fcy\u00fc" }, { id: "set", label: "Ayarlar" }, { id: "guide", label: "Rehber" }];
```

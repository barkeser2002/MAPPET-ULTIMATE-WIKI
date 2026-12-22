# simbiyotkubbe.js — üst seviye kod

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](_ust-seviye-3.md)

```javascript
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];
    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};
// dolu daire (sat\u0131r sat\u0131r)
Pen.prototype.circle = function (cx, cy, r, rgb, a)
{
    for (var dy = -r; dy <= r; dy++)
    {
        var w = Math.floor(Math.sqrt(r * r - dy * dy));
        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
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
Shell.prototype.chips = function (prefix, opts, x, y, w, gap, cur, disabled)
{
    var n = opts.length;
    var cw = Math.floor((w - gap * (n - 1)) / n);
    for (var i = 0; i < n; i++)
    {
        var cx = x + i * (cw + gap);
        var on = (String(cur) === String(opts[i].v));
        this.rect(cx - 1, y - 1, cw + 2, 20, on ? TH.violet : TH.border);
        this.grad(cx, y, cw, 18, on ? 0x7c3aed : TH.card2, on ? 0x4c1d95 : TH.card);
        this.text(opts[i].label, cx + cw / 2, y + 5, on ? 0xffffff : (disabled ? TH.faint : TH.dim), 0.5);
        if (!disabled) this.click(prefix + ":" + opts[i].v, cx, y, cw, 18, opts[i].tip);
    }
};
```

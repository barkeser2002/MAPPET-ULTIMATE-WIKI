# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    this.rect(hx, gy - 4, 9, 4, 0x0a0e22);
    // govde (yuvarlak firca ile bukulur)
    for (i = 0; i <= 28; i += 2) this.circle(Math.round(hx + sx * i), Math.round(hipY + sy * i), 8, mixc(0x2a3a6a, 0x1a2650, i / 28));
    // kollar sarkar
    var shx = Math.round(hx + sx * 24), shy = Math.round(hipY + sy * 24);
    for (i = 0; i < 24; i += 2) this.circle(shx + 1, shy + i, 3, 0x2a3a6a);
    this.circle(shx + 1, shy + 25, 3, 0xe0b090);
    // kafa (biraz daha fazla egilir)
    var th2 = th * 1.12;
    var hx2 = Math.round(hx - Math.sin(th2) * 38), hy2 = Math.round(hipY - Math.cos(th2) * 38);
    this.circle(hx2, hy2, 8, 0xe0b090);
    this.circle(hx2 - 2, hy2 - 3, 8, 0x2a1a0a, 0xff);
    this.circle(hx2, hy2 + 1, 7, 0xe0b090);
    this.rect(hx2 - 4, hy2 + 1, 2, 2, 0x1a1008);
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

# zihintasi.js — üst seviye kod

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    var w = tw(label) + 12;
    var px = ax === 1 ? x - w : x;
    this.rect(px, y, w, 12, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);
    return w;
};
Pen.prototype.bar = function (x, y, w, h, frac, top, bot)
{
    this.rect(x, y, w, h, 0x050307);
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
// Zihin Ta\u015f\u0131: s\u0131v\u0131r a\u011fz\u0131 alt\u0131gen (elmas) kesim, \u00e7ok y\u00fczeyli
Pen.prototype.gem = function (cx, cy, r, glow)
{
    var i;
    // hare
    for (i = 4; i >= 1; i--) this.circle(cx, cy, r + i * 7, TH.gold, Math.round(0x10 * glow * (5 - i) / 4));
    for (var dy = -r; dy <= r; dy++)
    {
        var f = Math.abs(dy) / r;
        var hw = Math.round(r * 0.88 * (f <= 0.45 ? 1 : (1 - (f - 0.45) / 0.55 * 0.92)));
        if (hw < 1) hw = 1;
        // sol a\u00e7\u0131k, sa\u011f koyu y\u00fczey
        var t = (dy + r) / (2 * r);
        var light = mixc(0xfff7b8, 0xffcc33, t * 0.8);
        var dark = mixc(0xe2a400, 0x8a5a00, t);
```

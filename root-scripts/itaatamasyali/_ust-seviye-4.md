# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
Pen.prototype.text = function (s, x, y, rgb, ax) { this.g.text(String(s), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0); };
Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);
    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};
Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 12;
    var px = ax === 1 ? x - w : x;
    this.rect(px, y, w, 12, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);
    return w;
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
// OyuncuAdi: ayakta, tacli, altin isikli
Pen.prototype.ayakta = function (hx, gy)
{
    var i;
    // altin isinlar
    for (i = 0; i < 14; i++)
    {
        var an = -Math.PI / 2 + (i - 6.5) * 0.22;
        for (var r = 22; r < 50; r += 3) this.rect(Math.round(hx + Math.cos(an) * r), Math.round(gy - 72 + Math.sin(an) * r), 2, 2, TH.gold, 0x50 - Math.round(r));
    }
    this.circle(hx, gy - 66, 24, TH.gold, 0x14);
    // bacaklar + govde
    this.rect(hx - 9, gy - 30, 8, 30, 0x2a1a0a);
```

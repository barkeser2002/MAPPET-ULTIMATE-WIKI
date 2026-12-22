# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 4/17 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    { id: "hist", label: "Tarih", key: 6 },
    { id: "admin", label: "Y\u00f6netim", key: 7, admin: true }
];
Pen.prototype.rect = function (x, y, w, h, rgb, a)
{
    this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb));
};
Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;
    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};
// ax: 0 sol, 0.5 orta, 1 sağ
Pen.prototype.text = function (str, x, y, rgb, ax)
{
    this.g.text(String(str), x, y, rgb === undefined ? TH.text : rgb, ax === undefined ? 0 : ax, 0);
};
Pen.prototype.card = function (x, y, w, h, accent)
{
    this.rect(x - 1, y - 1, w + 2, h + 2, TH.border);
    this.grad(x, y, w, h, TH.card2, TH.card);
    if (accent !== undefined) this.rect(x, y, 3, h, accent);
};
Pen.prototype.pill = function (x, y, label, rgb, ax)
{
    var w = tw(label) + 10;
    var px = ax === 1 ? x - w : x;
    this.rect(px, y, w, 11, rgb, 0x44);
    this.rect(px, y, w, 1, rgb, 0xaa);
    this.text(label, px + w / 2, y + 2, rgb, 0.5);
    return w;
};
Pen.prototype.bar = function (x, y, w, h, frac, rgb)
{
    this.rect(x, y, w, h, 0x0b0f1d);
    this.rect(x + 1, y + 1, Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1))), h - 2, rgb);
};
Pen.prototype.face = function (label, x, y, w, h, style, disabled)
{
    var st = disabled ? BTN.disabled : BTN[style || "secondary"];
    this.rect(x, y + h, w, 1, 0x000000, 0x90);
    this.grad(x, y, w, h, st.top, st.bot);
    this.rect(x, y, w, 1, 0xffffff, 0x50);
    this.text(label, x + w / 2, y + Math.floor((h - 8) / 2), st.fg, 0.5);
};
Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;
```

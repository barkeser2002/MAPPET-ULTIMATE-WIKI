# simbiyotkubbe.js — üst seviye kod

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    violet: 0xa855f7, deep: 0x5b21b6, cyan: 0x7df9ff, green: 0x5ee6a8, red: 0xff4d6d, gold: 0xf5c451, orange: 0xffa94d,
    text: 0xf1eaff, dim: 0x9d8fc0, faint: 0x5d4f80
};
var BTN = {
    primary: { top: 0x9d4dff, bot: 0x5b21b6, fg: 0xffffff },
    danger: { top: 0xff4d6d, bot: 0xa31635, fg: 0xffffff },
    success: { top: 0x4fd197, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x3b2670, bot: 0x261747, fg: 0xf1eaff },
    ghost: { top: 0x22123a, bot: 0x170d26, fg: 0xb9a9dd },
    disabled: { top: 0x1f1530, bot: 0x180f27, fg: 0x5d4f80 }
};
Pen.prototype.rect = function (x, y, w, h, rgb, a) { this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb)); };
Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;
    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};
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
Pen.prototype.bar = function (x, y, w, h, frac, rgb)
{
    this.rect(x, y, w, h, 0x07040d);
    this.rect(x + 1, y + 1, Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1))), h - 2, rgb);
};
Pen.prototype.face = function (label, x, y, w, h, style, disabled)
```

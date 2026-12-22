# kaosparcalama.js — üst seviye kod

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    bg: 0x090305, panel: 0x12060a, card: 0x1c0a10, card2: 0x2a0e18, border: 0x5a1426,
    red: 0xff2640, crimson: 0xc0143c, pink: 0xff8aa0, dark: 0x6a0818, gold: 0xf5c451, green: 0x69f0ae, cyan: 0x7df9ff,
    text: 0xffeef2, dim: 0xc09aa4, faint: 0x7a5560
};
var BTN = {
    primary: { top: 0xff4a62, bot: 0x9c0e2c, fg: 0xffffff },
    danger: { top: 0xe0314b, bot: 0x7a0c20, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x5a1a30, bot: 0x3a0f20, fg: 0xffeef2 },
    ghost: { top: 0x2a0e18, bot: 0x1c0a10, fg: 0xd6aab4 },
    disabled: { top: 0x20080f, bot: 0x180609, fg: 0x7a5560 }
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
Pen.prototype.bar = function (x, y, w, h, frac, top, bot)
{
    this.rect(x, y, w, h, 0x050203);
    var fw = Math.max(0, Math.round((w - 2) * clamp(frac, 0, 1)));
```

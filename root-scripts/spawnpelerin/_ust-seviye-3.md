# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
// ---------------------------------------------------------------------
var W = 480, H = 332;
var TH = {
    bg: 0x050203, panel: 0x0d0507, card: 0x170a0d, card2: 0x26100f, border: 0x5a1a1c,
    red: 0xe0202a, crimson: 0x9c0e16, dark: 0x4a0810, green: 0x39ff6e, steel: 0xb0b4c0, white: 0xffffff, gold: 0xf5c451, orange: 0xffa94d,
    text: 0xf4e8e8, dim: 0xb89a9c, faint: 0x7a5a5c
};
var BTN = {
    primary: { top: 0xf0343e, bot: 0x8a0c14, fg: 0xffffff },
    success: { top: 0x39ff6e, bot: 0x16a040, fg: 0x021208 },
    secondary: { top: 0x4a1a1c, bot: 0x2e0e10, fg: 0xf4e8e8 },
    ghost: { top: 0x26100f, bot: 0x170a0d, fg: 0xd0b0b0 },
    disabled: { top: 0x1c0a0c, bot: 0x140607, fg: 0x7a5a5c }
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
    this.rect(x, y, w, h, 0x030102);
```

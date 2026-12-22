# zihintasi.js — üst seviye kod

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    "minecraft:entity.enderman.stare", "minecraft:entity.ghast.scream", "minecraft:block.chest.open", "minecraft:entity.wither.ambient", "minecraft:entity.generic.explode"];
// ---------------------------------------------------------------------
//  ARAY\u00dcZ
// ---------------------------------------------------------------------
var W = 480, H = 332;
var TH = {
    bg: 0x070509, panel: 0x0f0b14, card: 0x181220, card2: 0x241a33, border: 0x4a3a1c,
    gold: 0xffcc33, light: 0xfff3a0, deep: 0xb07a00, cyan: 0x7df9ff, violet: 0xb388ff, green: 0x69f0ae, red: 0xff5a6e, orange: 0xff9f1c,
    text: 0xfdf6e3, dim: 0xb8a98a, faint: 0x6e6248
};
var BTN = {
    primary: { top: 0xffdd55, bot: 0xc88a00, fg: 0x1a1200 },
    danger: { top: 0xff6e82, bot: 0xa8183a, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x4a3a66, bot: 0x2f2444, fg: 0xfdf6e3 },
    ghost: { top: 0x241a33, bot: 0x181220, fg: 0xcdbf9e },
    disabled: { top: 0x1c1626, bot: 0x14101b, fg: 0x6e6248 }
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
```

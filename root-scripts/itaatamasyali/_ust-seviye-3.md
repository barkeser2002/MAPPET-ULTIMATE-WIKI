# itaatamasyali.js — üst seviye kod

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var K_MORPH = "itaat_morph";     // Oyuncu state: egilmeden onceki morph (NBT yazisi)
var K_MORPHVAR = "itaat_morphvar"; // Oyuncu state: morph'u biz mi degistirdik (1/0)
var SS = "\u00a7";
var POZLAR = ["sneaking", "kneeling", "crouching"];
var DURUM = "";
var A = null;                    // o anki ayarlar (her giriste yuklenir)
// ---------------------------------------------------
//  EFEKTLER (sadece gorsel / ses)
// ---------------------------------------------------
var PTIP = {};
// ---------------------------------------------------
//  GOVDE EGME (morph pozu)
// ---------------------------------------------------
// ---------------------------------------------------
//  ARAYUZ (PANEL)
// ---------------------------------------------------
var W = 480, H = 336;
var TH = {
    bg: 0x07050d, panel: 0x0f0a1a, card: 0x181028, card2: 0x261a3c, border: 0x5a4220,
    gold: 0xf0c050, light: 0xfff0b0, deep: 0x8a6418, violet: 0x8a4cff, crimson: 0xc0204a, green: 0x69f0ae, orange: 0xffa94d,
    text: 0xf8f0e0, dim: 0xbcab88, faint: 0x6e6048
};
var BTN = {
    primary: { top: 0xffdc6a, bot: 0xb8860b, fg: 0x1a1200 },
    danger: { top: 0xe0405a, bot: 0x8a1230, fg: 0xffffff },
    success: { top: 0x69f0ae, bot: 0x2f9a6a, fg: 0x06150e },
    secondary: { top: 0x4a3a6e, bot: 0x30244e, fg: 0xf8f0e0 },
    ghost: { top: 0x261a3c, bot: 0x181028, fg: 0xd0c0a0 },
    disabled: { top: 0x1c1428, bot: 0x140e1c, fg: 0x6e6048 }
};
Pen.prototype.rect = function (x, y, w, h, rgb, a) { this.g.rect(x, y, w, h, C(a === undefined ? 0xff : a, rgb)); };
Pen.prototype.grad = function (x, y, w, h, top, bot, a)
{
    var al = a === undefined ? 0xff : a;
    this.g.gradient(x, y, w, h, C(al, top), C(al, bot));
};
```

# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 3/17 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    deniz: ["Denizi", "K\u00f6rfez", "Okyanus", "Bo\u011faz"]
};
var _MD = null;
// ---------------------------------------------------------------------
//  BİRLİKLER, HARİTA DURUMU, İLİŞKİLER
// ---------------------------------------------------------------------
var COLORS = [0xe74c3c, 0xe67e22, 0xf1c40f, 0x2ecc71, 0x1abc9c, 0x3498db, 0x9b59b6, 0xe84393, 0xecf0f1, 0x95a5a6, 0x8d6e63, 0x00e5ff];
var EMBLEMS = ["\u2605", "\u2666", "\u2663", "\u2660", "\u2665", "\u2600", "\u263d", "\u2726", "\u273f", "\u265b", "\u2691", "\u2620"];
// ---------------------------------------------------------------------
//  ARAYÜZ KİTİ
// ---------------------------------------------------------------------
var W = 520, H = 312;           // panel boyutu
var CY = 64;                    // içerik alanı başlangıcı (sekmelerin altı)
var TH = {
    bg: 0x090c15, panel: 0x10152a, card: 0x171d36, card2: 0x1f2748, border: 0x2b3560,
    gold: 0xf5c451, violet: 0x9b8cff, cyan: 0x4dd0e1, green: 0x5ee6a8, red: 0xff6b6b, orange: 0xffa94d,
    text: 0xe8ecf8, dim: 0x8f9bb8, faint: 0x5b6585
};
var BTN = {
    primary: { top: 0xffd966, bot: 0xd9a02b, fg: 0x1a1200 },
    secondary: { top: 0x3d4a80, bot: 0x2a3260, fg: 0xe8ecf8 },
    danger: { top: 0xe55c5c, bot: 0xa83232, fg: 0xffffff },
    success: { top: 0x4fd197, bot: 0x2f9a6a, fg: 0x06150e },
    ghost: { top: 0x1f2748, bot: 0x171d36, fg: 0xaab4d4 },
    disabled: { top: 0x20263e, bot: 0x1a2035, fg: 0x5b6585 }
};
var SCREENS = {};
var ROUTES = {};
var TABS = [
    { id: "map", label: "Harita", key: 2 },
    { id: "faction", label: "Birlik", key: 3 },
    { id: "diplo", label: "Diplomasi", key: 4 },
    { id: "war", label: "Sava\u015flar", key: 5 },
```

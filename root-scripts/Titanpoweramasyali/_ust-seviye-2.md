# Titanpoweramasyali.js — üst seviye kod

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    girisKapali: false             // true: sunucu acilinca / oyuncu girince Titan Power kapali baslasin
};
var NS = "titan.";
// ---------------------------------------------------------------- GUI yardimcilari
var CW = 384;                      // icerik satir genisligi
var BTN = {ok: 0x2e9e5b, bad: 0xc0392b, neu: 0x2a3a4a, gold: 0xb8860b, blue: 0x2d6cdf, dis: 0x3a3f47, purple: 0x7b4bb8};
CW = 444;
BTN.blue = 0xc2410c;
BTN.gold = 0xa8741a;
BTN.neu = 0x2e2420;
BTN.ok = 0x2e8b57;
// ---------------------------------------------------------------- yumruk (piksel sanati)
var ART = [
    "...XXXXXXX..",
    "..XXXXXXXXX.",
    ".XXXXXXXXXXX",
    ".XXXXXXXXXXX",
    ".XXSXXSXXSXX",
    ".XXXXXXXXXXX",
    "..XXXXXXXXXX",
    "...XXXXXXXX.",
    "....XXXXXX..",
    "....XXXXXX.."
];
var TABS = [
    {id: "power", n: "G\u00fc\u00e7"},
    {id: "set", n: "Ayarlar"},
    {id: "log", n: "Olaylar & Kalibrasyon"},
    {id: "guide", n: "Rehber"}
];
var PAGE_FN = {power: page_power, set: page_set, log: page_log, guide: page_guide};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, tt: act_tt, cf: act_cf};
```

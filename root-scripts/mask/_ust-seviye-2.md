# mask.js — üst seviye kod

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    cone: 110,                    // Grand Master'in "gorus acisi" (derece, tam aci)
    stunSeconds: 20,              // carptirma suresi
    cooldownSeconds: 90,          // maskeli kisinin gucu tekrar kullanma bekleme suresi
    stunLevel: 6                  // yavaslik seviyesi: 2 hafif, 4 orta, 6 tam hareketsiz
};
var TAG = "AthenaGrandMask";
var NS = "gmask.";
var ATH = "athena.";
// ---------------------------------------------------------------- GUI yardimcilari
var CW = 384;                      // icerik satir genisligi
var BTN = {ok: 0x2e9e5b, bad: 0xc0392b, neu: 0x2a3a4a, gold: 0xb8860b, blue: 0x2d6cdf, dis: 0x3a3f47, purple: 0x7b4bb8};
CW = 484;
BTN.blue = 0x6a3fb0;
BTN.gold = 0xa8741a;
BTN.neu = 0x2c2438;
var TABS = [
    {id: "forge", n: "M\u00fch\u00fcr At\u00f6lyesi", need: "forger"},
    {id: "power", n: "G\u00fc\u00e7 Paneli"},
    {id: "log", n: "Kay\u0131tlar", need: "forger"},
    {id: "lore", n: "Efsane"},
    {id: "set", n: "Ayarlar", need: "admin"}
];
// ---------------------------------------------------------------- maske resmi (piksel sanati)
var ART = [
    "..SSSSSSSS..",
    ".SSSSSSSSSS.",
    "SSSSSSSSSSSS",
    "SSEESSSSEESS",
    "SSEESSSSEESS",
    "SSSSSSSSSSSS",
    ".SSSGGGGSSS.",
    "..SSSGGSSS..",
    "...SSSSSS...",
    "....SSSS...."
];
var PAGE_FN = {forge: page_forge, power: page_power, log: page_log, lore: page_lore, set: page_set};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, pick: act_pick, mk: act_mk, pw: act_pw, cf: act_cf};
```

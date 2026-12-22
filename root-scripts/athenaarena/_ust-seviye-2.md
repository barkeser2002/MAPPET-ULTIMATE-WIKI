# athenaarena.js — üst seviye kod

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    dailyRpCap: 60,              // oyuncu basina gunluk arena RP puani
    pairDailyCap: 3,             // ayni iki oyuncu arasinda gunluk dereceli mac limiti
    maxHistory: 15,
    diceLogMax: 80,
    perPage: 5
};
var NS = "arena.", ATH = "athena.";
var HOUR = 3600000, DAY = 86400000;
var LOGC = {g: 0x69f0ae, r: 0xff8a80, y: 0xffe082, b: 0x81d4fa, w: 0xcfd8dc, p: 0xce93d8};
var MODES = {
    fr: {n: "Dostluk", c: 0x81c784, d: "Puans\u0131z, sadece e\u011flence"},
    rk: {n: "Dereceli", c: 0xffc857, d: "Reyting + RP puan\u0131"},
    war: {n: "Sava\u015f", c: 0xff5a36, d: "Reyting + RP + cephe skoru"}
};
var ATTR = [["str", "G\u00fc\u00e7"], ["agi", "\u00c7eviklik"], ["con", "Dayan\u0131kl\u0131l\u0131k"], ["mnd", "Zihin"], ["luk", "\u015eans"]];
var ATTRN = {str: "G\u00fc\u00e7", agi: "\u00c7eviklik", con: "Dayan\u0131kl\u0131l\u0131k", mnd: "Zihin", luk: "\u015eans"};
var ROLES = {
    admin: {n: "Y\u00f6netici", c: 0xff5252},
    den: {n: "RP Denetleyici", c: 0xffa726},
    yet: {n: "RP Yetkilisi", c: 0xba68c8},
    bld: {n: "Builder", c: 0x4dd0e1}
};
// ---------------------------------------------------------------- GUI yardimcilari
var CW = 384;                      // icerik satir genisligi
var BTN = {ok: 0x2e9e5b, bad: 0xc0392b, neu: 0x2a3a4a, gold: 0xb8860b, blue: 0x2d6cdf, dis: 0x3a3f47, purple: 0x7b4bb8};
BTN.blue = 0xc2491d;
BTN.gold = 0xa8741a;
// ---------------------------------------------------------------- sayfa kaydi
var PAGES = [
    {id: "arena", n: "Arena"},
    {id: "chal", n: "Meydan Okuma"},
    {id: "live", n: "Canl\u0131 Ma\u00e7lar"},
    {id: "dice", n: "RP Zar\u0131"},
    {id: "rank", n: "S\u0131ralama & Cephe"},
    {id: "hist", n: "Ge\u00e7mi\u015fim"},
```

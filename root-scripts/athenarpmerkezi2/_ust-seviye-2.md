# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    slaOpenHours: 24,        // bu sureyi asan ACIK talepler kirmizi gorunur
    slaUrgentHours: 6,       // acil taleplerde sinir
    reopenHours: 72,         // cozulen talep bu sure icinde yeniden acilabilir
    maxReopen: 2             // bir talebin en fazla yeniden acilma sayisi
};
// ---------------------------------------------------------------- tema
var TH = {
    bg: 0x0b1020, panel: 0x121a33, panel2: 0x1a2447, line: 0x2a3566,
    gold: 0xf5c542, goldDark: 0xb8860b, teal: 0x2dd4bf,
    text: 0xe5e7eb, mute: 0x94a3b8, dim: 0x64748b,
    ok: 0x22c55e, warn: 0xf59e0b, bad: 0xef4444, info: 0x38bdf8, violet: 0xa78bfa
};
// ---------------------------------------------------------------- roller
var ROLE_KEYS = ["admin", "mod", "rp", "builder"];
var ROLE_INFO = {
    admin: { name: "Y\u00f6netici", color: TH.gold },
    mod: { name: "RP Denetleyici", color: TH.bad },
    rp: { name: "RP Yetkilisi", color: TH.violet },
    builder: { name: "Builder", color: TH.info }
};
// ---------------------------------------------------------------- talep turleri
var TYPE_KEYS = ["item", "build", "report", "support"];
var TYPES = {
    item: {
        name: "Efsane Item Talebi", short: "Item", dept: "rp", color: TH.gold,
        desc: "Efsanen i\u00e7in \u00f6zel item, silah veya z\u0131rh yapt\u0131r. RP Yetkilileri talebini inceler.",
        fields: [
            { k: "efsane", l: "Efsane", t: "text", max: 40, req: true, title: true },
            { k: "esya", l: "Item ad\u0131", t: "text", max: 40, req: true, title: true },
            { k: "tur", l: "T\u00fcr", t: "pick", o: ["Silah", "Z\u0131rh", "Aksesuar", "Alet", "Di\u011fer"] },
```

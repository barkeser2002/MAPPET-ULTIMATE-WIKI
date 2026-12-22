# ezo7.js — üst seviye kod

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// ======================================================
// GOD EMPEROR DOOM
// COSMIC CHOKEHOLD
// Mappet 0.9 | Minecraft 1.12.2
// Giriş: main
// ======================================================
var CONFIG = {
    sahip: "OyuncuAdi",
    menzil: 45,
    havayaKaldirma: 2.8,
    hasarSaniyede: 1,
    hasarAraligi: 20,
    kolUzatmaTick: 22,
    aniKaldirmaTick: 3,
    kolAcisi: 82,
    kolYukselmeAcisi: 145,
    struggleHizi: 0.38,
    bobGucu: 0.07,
    efekt: true,
    ses: true
};
var AKTIF_KISILER = {};
var UZUV_SIRASI = [
    "anchor", "body", "head",
    "left_arm", "right_arm",
    "left_leg", "right_leg",
    "bodywear", "left_armwear", "right_armwear",
    "left_legwear", "right_legwear", "outer"
];
var ALEX_P = {
    anchor: [0, 16, 0],
    body: [0, 8, 0],
    head: [0, 8, 0],
    left_arm: [5.5, -2, 0],
    right_arm: [-5.5, -2, 0],
    left_leg: [2, -12, 0],
    right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0],
    left_armwear: [0, -4, 0],
    right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0],
    right_legwear: [0, -6, 0],
    outer: [0, 4, 0]
};
var PARAMETRELER = [
    "tb", "ay", "arx", "ary", "arz",
    "bx", "by", "bz", "hx", "hy", "hz",
    "rax", "ray", "raz", "lax", "lay", "laz",
    "rlx", "rly", "rlz", "llx", "lly", "llz"
];
var YESIL = [0.08, 1.0, 0.18];
var ACIK_YESIL = [0.35, 1.0, 0.45];
var KOYU_YESIL = [0.015, 0.45, 0.08];
var ST_AKTIF = "doom_choke_active";
var ST_HEDEF = "doom_choke_target";
var ST_SAHIP = "doom_choke_owner";
var ST_TOKEN = "doom_choke_token";
var ST_BASE = "doom_choke_original";
var ST_RELEASE = "doom_choke_release";
// ======================================================
// GENEL
```

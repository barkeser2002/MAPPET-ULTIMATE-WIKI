# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    gucAnahtarlari: ["zt_e", "zt_sel", "kn_e", "lt_e", "hs_e", "zk_st_adet", "ts_t_zihin", "eb_e", "sari_gozler", "immun_on"],
    sifirlanacak: ["zt_on", "zt_sk", "zt_e", "zt_sel", "kn_on", "kn_e", "lt_on", "lt_e", "hs_on", "hs_e", "zk_on", "zk_cd",
        "ts_t_zihin", "ts_t_zaman", "ts_t_uzay", "ts_t_gercek", "ts_t_guc", "ts_t_ruh", "eb_e", "eb_sk", "immun_on"],
    pozitifEfektler: ["speed", "strength", "jump_boost", "resistance", "regeneration", "haste", "night_vision", "invisibility", "fire_resistance", "water_breathing", "absorption", "health_boost"],
    ekKomutlar: [],          // guc silinince calisacak komutlar, ornek: "clear {player} mod:esya", "tag {player} remove super"
    geriKomutlar: [],        // guc geri verilince calisacak komutlar
    morphSifirla: false,     // guc silinince morph'u da kaldir
    yaratici: false
};
var SS = "\u00a7";
var BEYAZ = [1.0, 1.0, 1.0];
var SARI = [1.0, 0.9, 0.25];
var TURUNCU = [1.0, 0.5, 0.08];
var KIRMIZI = [0.95, 0.12, 0.05];
var GRI = [0.42, 0.4, 0.38];
var KOYUGRI = [0.2, 0.19, 0.18];
var YESIL = [0.55, 1.0, 0.2];
var MAVI = [0.25, 0.65, 1.0];
var CYAN = [0.7, 0.95, 1.0];
var PT = {};
// ---------------------------------------------------------------------
//  ARAYUZ
// ---------------------------------------------------------------------
var W = 480, H = 340;
var TH = {
    bg: 0x05060a, panel: 0x0b0d14, card: 0x131722, card2: 0x1e2434, border: 0x3a4262,
    blue: 0x2e5cff, navy: 0x13235a, red: 0xe0283c, yellow: 0xffd400, green: 0x9cff2e, orange: 0xff8a1a, cyan: 0x7dd8ff, white: 0xffffff, vial: 0x3a9cff,
    text: 0xeef2ff, dim: 0x98a2c4, faint: 0x555e80
};
var BTN = {
    primary: { top: 0xffe14a, bot: 0xc89a00, fg: 0x1a1400 },
```

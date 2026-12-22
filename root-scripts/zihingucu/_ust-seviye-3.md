# zihingucu.js — üst seviye kod

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var DEF = { time: 20, path: 0, thoughts: 1, alerts: 1, backlash: 1, glow: 1, snd: 1, mobs: 1, smode: 0 };
var PW = 300, PH = 300;
// radar yerlesimi (panel icinde)
var RX = 16, RY = 98, RS = 132, RC = 66, RR = 62;
// hedefe gore yon oku (oyuncunun bakisina gore)
var ARROWS = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"];
var MODE_NAMES = ["Duvar", "Yan\u0131lsama", "Ayna"];
var INTENTS = {
    vurmak: { text: "Sana vurmak \u00fczere!", short: "VURMAK \u00dcZERE", conf: 0.92, danger: true },
    nisan: { text: "Ni\u015fan al\u0131yor (menzilli sald\u0131r\u0131)", short: "N\u0130\u015eAN ALIYOR", conf: 0.85, danger: true },
    buyu: { text: "B\u00fcy\u00fc haz\u0131rl\u0131yor", short: "B\u00dcY\u00dc HAZIRLIYOR", conf: 0.8, danger: true },
    atilis: { text: "Sana do\u011fru at\u0131l\u0131yor", short: "SANA DO\u011eRU", conf: 0.78, danger: true },
    kacis: { text: "Geri \u00e7ekiliyor / ka\u00e7\u0131yor", short: "KA\u00c7IYOR", conf: 0.8, danger: false },
    zipla: { text: "Havaya s\u0131\u00e7rad\u0131", short: "SI\u00c7RIYOR", conf: 0.6, danger: false },
    yan: { text: "Yandan dolan\u0131yor", short: "DOLANIYOR", conf: 0.65, danger: true },
    pusu: { text: "Pusuya yat\u0131yor", short: "PUSUDA", conf: 0.7, danger: true },
    bekle: { text: "Ba\u015fka y\u00f6ne bak\u0131yor, bekliyor", short: "BEKL\u0130YOR", conf: 0.6, danger: false },
    izle: { text: "Seni izliyor", short: "\u0130Z\u0130L\u0130YOR", conf: 0.55, danger: false },
    dusun: { text: "Ne yapaca\u011f\u0131n\u0131 d\u00fc\u015f\u00fcn\u00fcyor", short: "D\u00dc\u015e\u00dcN\u00dcYOR", conf: 0.4, danger: false }
};
```

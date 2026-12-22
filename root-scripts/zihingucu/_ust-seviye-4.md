# zihingucu.js — üst seviye kod

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](_ust-seviye-3.md)

```javascript
var EMOTIONS = { vurmak: "\u00f6fkeli", nisan: "odaklanm\u0131\u015f", buyu: "kararl\u0131", atilis: "h\u0131rsl\u0131", kacis: "korkmu\u015f", zipla: "tetikte", yan: "s\u0131nay\u0131c\u0131", pusu: "sab\u0131rl\u0131", bekle: "sakin", izle: "tedirgin", dusun: "karars\u0131z" };
var THOUGHTS = {
    vurmak: ["Tam vaktidir... vuraca\u011f\u0131m.", "A\u00e7\u0131\u011f\u0131n\u0131 g\u00f6rd\u00fcm.", "\u015eimdi!"],
    nisan: ["Nefesimi tutmal\u0131y\u0131m...", "Tam hedefte.", "Bir at\u0131\u015f yeter."],
    buyu: ["S\u00f6zc\u00fckler dilimin ucunda...", "G\u00fcc\u00fc topluyorum."],
    atilis: ["Ona yeti\u015fmeliyim!", "Yak\u0131n d\u00f6v\u00fc\u015fte \u00fcst\u00fcn\u00fcm."],
    kacis: ["Burada kalamam...", "Geri \u00e7ekilmeliyim.", "Bu iyi de\u011fil."],
    zipla: ["Havadan yakalayay\u0131m."],
    yan: ["Arkas\u0131na ge\u00e7ebilirsem...", "A\u00e7\u0131 de\u011fi\u015ftiriyorum."],
    pusu: ["Sessiz ol... sessiz.", "Beklemeliyim, hen\u00fcz de\u011fil."],
    bekle: ["Etraf sakin.", "Bir ses mi duydum?"],
    izle: ["Beni fark etti mi?", "Dikkatli olmal\u0131y\u0131m."],
    dusun: ["Ne yapmal\u0131y\u0131m...", "Kafam kar\u0131\u015f\u0131k."],
    yarali: ["\u00c7ok yaral\u0131y\u0131m... dayanamayaca\u011f\u0131m.", "Can\u0131m \u00e7ekiliyor."]
};
// ---------------------------------------------------------------- panel
var VI = 0xb36bff, VI_L = 0xe1bbff;
var EYE = [
    "....#######....",
    "..###########..",
    ".####ooooo####.",
    "#####opppo#####",
    "#####opppo#####",
    "#####opppo#####",
    ".####ooooo####.",
    "..###########..",
    "....#######...."
];
```

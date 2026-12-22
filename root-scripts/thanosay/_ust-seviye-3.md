# thanosay.js — üst seviye kod

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_ust-seviye-2.md)

```javascript
    // sabit, dengeli dagilmis (Fibonacci) yuzey noktalari
    var n = 96;
    for (var i = 0; i < n; i++)
    {
        var y = 1 - 2 * (i + 0.5) / n;
        var r = Math.sqrt(1 - y * y);
        var a = i * 2.399963;
        SPH.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
})();
// ---------------------------------------------------------------- GUI yardimcilari
var CW = 384;                      // icerik satir genisligi
var BTN = {ok: 0x2e9e5b, bad: 0xc0392b, neu: 0x2a3a4a, gold: 0xb8860b, blue: 0x2d6cdf, dis: 0x3a3f47, purple: 0x7b4bb8};
function numIn(X, id, def)
{
    var n = X.v["in"][id];
    return (n === undefined) ? def : Math.round(Number(n));
}
CW = 464;
BTN.blue = 0x5b3fb8;
BTN.gold = 0xa8841a;
BTN.neu = 0x262236;
BTN.ok = 0x2e8b57;
// ---------------------------------------------------------------- ay (piksel sanati)
var ART = [
    "....XXXXXX....",
    "..XXXXXXXXXX..",
    ".XXXXCXXXXXXX.",
    ".XXXXXXXXXCXX.",
    "XXXXXXXXXXXXXX",
    "XXCCXXXXXXXXXX",
    "XXCCXXXXXXCXXX",
    "XXXXXXXXXXXXXX",
    "XXXXXXCXXXXXXX",
    ".XXXXXXXXXXXX.",
    ".XXXXXXXXCXXX.",
    "..XXXXXXXXXX..",
    "....XXXXXX...."
];
var TABS = [
    {id: "power", n: "G\u00fc\u00e7"},
    {id: "set", n: "Ayarlar"},
    {id: "guide", n: "Rehber"}
];
var PHASE = {pull: "Ay g\u00f6kten iniyor...", hold: "Ay elinde", fly: "Ay f\u0131rlat\u0131ld\u0131!", boom: "Ay \u00e7arpt\u0131", fade: "Ay da\u011f\u0131l\u0131yor"};
var PAGE_FN = {power: page_power, set: page_set, guide: page_guide};
var ACT = {nav: act_nav, flt: act_flt, pg: act_pg, ay: act_ay, cf: act_cf};
```

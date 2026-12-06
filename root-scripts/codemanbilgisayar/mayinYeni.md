# codemanbilgisayar.js — mayinYeni() (satır 3081)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinYeni(sev) {
    var s = MAYIN_SEVIYE[sev] || MAYIN_SEVIYE.kolay;
    var n = s[0] * s[1], bos = "";
    for (var i = 0; i < n; i++) bos += "0";
    return { sev: sev, w: s[0], h: s[1], m: s[2], may: bos, acik: bos, bay: bos, durum: "hazir", bas: 0, bit: 0, bayrakMod: false };
}
```

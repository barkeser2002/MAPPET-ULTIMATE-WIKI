# codemanskilltree.js — veriOku() (satır 385)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriOku(p) {
    var st = p.getStates();
    var liste = listeCoz(sStr(st, ST.acik, '["kok"]'));
    var acik = {};
    for (var i = 0; i < liste.length; i++) acik[liste[i]] = true;
    var v = { puan: Math.max(0, Math.floor(sNum(st, ST.puan, CFG.baslangicPuan))),
        liste: liste, acik: acik, sec: sStr(st, ST.sec, ""), sekme: sStr(st, ST.sekme, "") };
    if (!BYID[v.sec]) v.sec = "";
    if (SEKMELER.indexOf(v.sekme) < 0) v.sekme = v.sec ? dugumSekmesi(BYID[v.sec]) : "day";
    if (!v.sec) v.sec = ilkSecim(v.sekme, v);
    return v;
}
```

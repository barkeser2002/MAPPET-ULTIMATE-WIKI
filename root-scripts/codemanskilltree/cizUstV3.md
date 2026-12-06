# codemanskilltree.js — cizUstV3() (satır 921)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizUstV3(g, L, v, p) {
    var s = istatistik(v), can = 0;
    try { can = Math.round(Number(p.getMaxHp())); } catch (e) {}
    yaz(g, "KANLI AYIN", 14, 5, TEMA.altin2);
    yaz(g, "YETENEK AGACI", 14, 15, TEMA.parlak);
    var hap = [["HIZ " + (s.hiz ? roma(s.hiz) : "-"), TEMA.mavi], ["KUV " + s.kuv, TEMA.parlak],
        ["CAN " + can, TEMA.yesil], ["PUAN " + v.puan, TEMA.altin]];
    var x = L.W - 26;
    for (var i = 0; i < hap.length; i++) {
        var w = mGen(hap[i][0]) + 10;
        x -= w;
        kutu(g, x, 5, w, 16, 0xff12080a);
        kutu(g, x, 5, w, 1, hap[i][1]);
        yaz(g, hap[i][0], x + w / 2, 9, hap[i][1], 0.5);
        x -= 4;
    }
}
```

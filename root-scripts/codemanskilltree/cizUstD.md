# codemanskilltree.js — cizUstD() (satır 1177)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizUstD(g, L, v, p) {
    var s = istatistik(v), can = 0;
    try { can = Math.round(Number(p.getMaxHp())); } catch (e) {}
    var hap = [["kalp", "" + can, TEMA.yesil], ["knife", "" + s.kuv, TEMA.parlak],
        ["bat", s.hiz ? roma(s.hiz) : "-", TEMA.mavi], ["drop", "" + v.puan, TEMA.altin]];
    var etiket = ["CAN", "KUV", "HIZ", "PUAN"];
    var x = L.W - 28;
    for (var i = hap.length - 1; i >= 0; i--) {
        var yazi = etiket[i] + " " + hap[i][1];
        var w = mGen(yazi) + 26;
        x -= w;
        resim(g, "ui/hap", x, 5, w, 16, renkA(hap[i][2], 255, 0.9));
        resim(g, "ikon/" + hap[i][0], x + 6, 8, 10, 10, renkA(hap[i][2], 255, 1));
        yaz(g, yazi, x + 18, 9, i === 3 ? TEMA.altin2 : TEMA.beyaz);
        x -= 3;
    }
    resim(g, "ui/kapat", L.W - 24, 3, 20, 20);
}
```

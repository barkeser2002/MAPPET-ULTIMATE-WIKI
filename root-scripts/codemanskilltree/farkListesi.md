# codemanskilltree.js — farkListesi() (satır 1029)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Acilirsa toplam degerler nasil degisir: [[etiket, once, sonra, renk], ...]
function farkListesi(v, n) {
    var a = istatistik(v), yeni = { liste: v.liste.concat([n.id]) }, b = istatistik(yeni), f = [];
    function sv(x) { return x ? roma(x) : "-"; }
    if (b.can !== a.can) f.push(["Can", "+" + a.can, "+" + b.can, TEMA.yesil]);
    if (b.kuv !== a.kuv) f.push(["Kuvvet", sv(a.kuv), sv(b.kuv), TEMA.parlak]);
    if (b.kaz !== a.kaz) f.push(["Kirma", sv(a.kaz), sv(b.kaz), TEMA.altin]);
    if (b.hiz !== a.hiz) f.push(["Hiz", sv(a.hiz), sv(b.hiz), TEMA.mavi]);
    else if (b.cev !== a.cev) f.push(["Ceviklik", "+" + a.cev, "+" + b.cev, TEMA.mavi]);
    if (b.dir !== a.dir) f.push(["Direnc", sv(a.dir), sv(b.dir), TEMA.mavi]);
    if (b.reg !== a.reg) f.push(["Yenilenme", sv(a.reg), sv(b.reg), TEMA.yesil]);
    if (b.gece !== a.gece) f.push(["Gece Gorusu", "yok", "var", TEMA.mavi]);
    return f;
}
```

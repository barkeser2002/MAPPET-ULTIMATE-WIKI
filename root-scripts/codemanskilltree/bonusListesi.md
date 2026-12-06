# codemanskilltree.js — bonusListesi() (satır 1016)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function bonusListesi(n) {
    var b = [];
    if (n.can > 0) b.push(["Can +" + n.can, TEMA.yesil]);
    if (n.kuv > 0) b.push(["Kuvvet " + roma(n.kuv) + " (+" + (n.kuv * CFG.kuvvetHasar) + ")", TEMA.parlak]);
    if (n.kaz > 0) b.push(["Hizli Kirma " + roma(n.kaz), TEMA.altin]);
    if (n.cev > 0) b.push(["Ceviklik +" + n.cev, TEMA.mavi]);
    if (n.dir > 0) b.push(["Direnc " + roma(n.dir), TEMA.mavi]);
    if (n.reg > 0) b.push(["Yenilenme " + roma(n.reg), TEMA.yesil]);
    if (n.gece) b.push(["Gece Gorusu", TEMA.mavi]);
    return b;
}
```

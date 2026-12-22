# kaosparcalama.js — ekranAyar() (satır 1573)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekranAyar(S, ayar)
{
    S.card(10, 64, 460, 252, TH.red);

    S.text(SS + "lKopma s\u00fcresi  " + SS + "7(par\u00e7alar\u0131n ayr\u0131lma h\u0131z\u0131)", 24, 74, TH.text);
    S.chips("set:sure", [{ v: 6, label: "H\u0131zl\u0131 (6 sn)" }, { v: 10, label: "Normal (10 sn)" }, { v: 16, label: "Yava\u015f (16 sn)" }], 24, 88, 432, 4, ayar.sure);

    S.text(SS + "lZ\u0131rh", 24, 116, TH.text);
    S.chips("set:zirh", [{ v: 0, label: "K\u0131r (yok olur)" }, { v: 1, label: "D\u00fc\u015f\u00fcr (par\u00e7al\u0131 d\u00fc\u015fer)" }, { v: 2, label: "Dokunma" }], 24, 130, 432, 4, ayar.zirh);

    S.text(SS + "lSon", 24, 158, TH.text);
    S.chips("set:son", [{ v: 0, label: "Yerde tut" }, { v: 1, label: "\u00d6ld\u00fcr" }, { v: 2, label: "Hemen toparla" }], 24, 172, 432, 4, ayar.son);

    S.text(SS + "lYerde en fazla  " + SS + "7(son = yerde tut)", 24, 200, TH.text);
    S.chips("set:tut", [{ v: 15, label: "15 sn" }, { v: 30, label: "30 sn" }, { v: 60, label: "60 sn" }, { v: 0, label: "S\u0131n\u0131rs\u0131z" }], 24, 214, 432, 4, ayar.tut);

    S.text(SS + "lEfekt yo\u011funlu\u011fu", 24, 242, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 24, 256, 210, 4, ayar.fx);

    S.toggle("tg:gizle", "Ger\u00e7ek g\u00f6vdeyi gizle", 246, 256, 210, ayar.gizle, "Sadece k\u0131z\u0131l par\u00e7alar g\u00f6r\u00fcn\u00fcr");
    S.toggle("tg:aci", "Ac\u0131 hasar\u0131 (\u00f6ld\u00fcrmez)", 24, 284, 210, ayar.aci, "Kopma s\u0131ras\u0131nda saniyede 1 HP");
    S.toggle("tg:poz", "Yat\u0131\u015f pozu (Blockbuster)", 246, 284, 210, ayar.poz, "Yerde yatarak yap\u0131\u015f\u0131r; model desteklemezse atlan\u0131r");
}
```

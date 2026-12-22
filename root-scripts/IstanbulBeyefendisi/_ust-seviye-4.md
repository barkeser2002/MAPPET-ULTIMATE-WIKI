# IstanbulBeyefendisi.js — üst seviye kod

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](_ust-seviye-3.md)

```javascript
// ---------------------------------------------------
var DURUM_ADLARI = {
    bekle: "Vakur Duru\u015f",
    yuru: "Vakur Y\u00fcr\u00fcy\u00fc\u015f",
    kosu: "Telasl\u0131 Ad\u0131mlar",
    egil: "Nazik E\u011filme",
    egil_yuru: "Temkinli Y\u00fcr\u00fcy\u00fc\u015f",
    hover: "Havada Sakinlik",
    ucus: "Ak\u0131c\u0131 S\u00fcz\u00fcl\u00fc\u015f",
    hizli: "H\u0131zl\u0131 S\u00fcz\u00fcl\u00fc\u015f",
    yukselis: "\u015eapka Tutarak Y\u00fckselme",
    dalis: "\u015eapka Tutarak Dal\u0131\u015f",
    slam: "Beyefendi Selam\u0131",
    kalkis: "Kalk\u0131\u015f",
    inis: "Yumu\u015fak \u0130ni\u015f",
    ziplama: "\u015eapka Tutarak S\u0131\u00e7rama",
    dusme: "D\u00fc\u015fme",
    yuz: "Zarif Y\u00fczme"
};
// Test listesi: [durum, sahte yatay hiz, sahte dikey hiz]
var TEST_LISTESI = [
    ["bekle", 0, 0], ["yuru", 0.18, 0], ["kosu", 0.3, 0], ["egil", 0, 0], ["egil_yuru", 0.08, 0],
    ["hover", 0, 0], ["kalkis", 0, 0], ["ucus", 0.35, 0], ["hizli", 0.85, 0], ["yukselis", 0.02, 0.4],
    ["dalis", 0.02, -0.5], ["slam", 0, 0], ["inis", 0, 0], ["ziplama", 0.1, 0.2], ["dusme", 0.1, -0.3], ["yuz", 0.1, 0]
];
var TEST_SURE = 70;
```

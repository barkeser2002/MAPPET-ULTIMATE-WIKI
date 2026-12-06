# codemankasilma.js — cizDinamik() (satır 129)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDinamik(g, p) {
    var kalan = kalanSn(p), hazir = kalan <= 0;
    cerceve(g, 256, 54, 130, 48, hazir ? TEMA.hazir : TEMA.cizgiParlak, TEMA.koyuKutu);
    yaz(g, hazir ? "ALINABILIR" : "BEKLEMEDE", 321, 64, hazir ? TEMA.hazir : TEMA.parlakKirmizi, 0.5);
    yaz(g, hazir ? "Simdi al!" : sureYazi(kalan), 321, 82, hazir ? TEMA.beyaz : TEMA.hata, 0.5);
    if (!hazir) {
        var oran = 1 - kalan / KAYNAK_CFG.beklemeSaniye;
        kutu(g, 260, 96, 122, 2, TEMA.cizgi);
        kutu(g, 260, 96, 122 * oran, 2, TEMA.hazir);
    }
 
    var durum = DURUM[ad(p)] || "";
    var hataMi = durum.indexOf("Bekle") === 0 || durum.indexOf("HATA") === 0;
    var renk = durum ? (hataMi ? TEMA.hata : TEMA.hazir) : TEMA.soluk;
    cerceve(g, 8, 214, 384, 14, TEMA.kart, TEMA.kart);
    kutu(g, 8, 214, 3, 14, renk);
    yaz(g, kirp(durum || "5 dakikada bir 10'ar odun, tas, komur, demir ve elmas al.", 370), 15, 217, renk);
}
```

# codemandeath.js — main() (satır 282)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var oyuncu = ad(p);
    if (!oyuncu) return;
 
    // Zaten hapisteyken olduyse: yeni ceza yok, donus noktasi korunur.
    if (AKTIF[oyuncu] || sNum(p, S_KALAN) > 0) {
        if (!AKTIF[oyuncu]) hapsiBaslat(c, p, sNum(p, S_KALAN), sNum(p, S_DAKIKA) || 1);
        return;
    }
 
    var sayi = Math.max(0, Math.floor(sNum(p, S_SAYI))) + 1;
    sSet(p, S_SAYI, sayi);
    var dakika = Math.min(HAPIS_CFG.maksimumDakika,
        Math.max(1, HAPIS_CFG.baslangicDakika + (sayi - 1) * HAPIS_CFG.eklenenDakika));
 
    var pos = p.getPosition();
    var tip = "";
    try { tip = String(c.getValue("damageType") || ""); } catch (eT) {}
    var don = { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), dim: boyut(p) };
    if (isNaN(don.x) || isNaN(don.y) || isNaN(don.z)) don = null;
    var guvensiz = !don || don.y < 1 || HAPIS_CFG.guvensizOlum.indexOf(tip) >= 0;
    donYaz(p, don);
 
    hapsiBaslat(c, p, dakika * 60 * 1000, dakika);
    if (guvensiz && AKTIF[oyuncu]) {
        if (AKTIF[oyuncu].don) AKTIF[oyuncu].don.guvensiz = true;
        else AKTIF[oyuncu].don = { guvensiz: true };
    }
    korlukVer(p, dakika * 60);
    titleGonder(p, dakika, dakika * 60);
}
```

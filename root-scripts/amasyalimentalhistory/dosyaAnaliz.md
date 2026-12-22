# amasyalimentalhistory.js — dosyaAnaliz() (satır 1734)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaAnaliz(B, ad)
{
    var c = B.c;
    var a = analizVerisi(c, ad);
    var enCok = 1;

    for (var i = 0; i < a.gunler.length; i++) enCok = Math.max(enCok, a.gunler[i]);

    kart(B, CX, 56, 176, 188, "AKTİVİTE (SON 14 GÜN)", C_CYAN);

    for (var g = 0; g < a.gunler.length; g++)
    {
        var yuk = Math.floor(a.gunler[g] * 100 / enCok);
        var x = CX + 10 + g * 11;

        B.g.rect(x, 78 + 100 - yuk, 9, Math.max(1, yuk), argb(g === a.gunler.length - 1 ? C_ALTIN : C_CYAN, 255));
    }

    B.g.rect(CX + 8, 178, 160, 1, argb(C_CIZGI, 255));
    etiket(B, "§814 gün önce", CX + 8, 182, 80, C_YAZI);
    etiket(B, "§8bugün", CX + 130, 182, 40, C_YAZI);
    yazi(B, "§7Toplam kayıtlı olay: §f" + a.toplam + "\n§7En yoğun gün: §f" + enCok + " olay", CX + 10, 198, 162, 40);

    var ym = "";

    for (var y = 0; y < a.yerler.length; y++) ym += "§6" + (y + 1) + ". §f" + kisalt(a.yerler[y][0], 28) + " §8x" + a.yerler[y][1] + "\n";

    kart(B, CX + 182, 56, 180, 90, "EN ÇOK GİDİLEN YERLER", C_YESIL);
    yazi(B, ym === "" ? "§8Yeterli mekân kaydı yok." : ym, CX + 190, 70, 168, 72);

    var km = "";

    for (var k = 0; k < a.kelimeler.length; k++) km += "§d" + a.kelimeler[k][0] + " §8x" + a.kelimeler[k][1] + "   ";

    kart(B, CX + 182, 150, 180, 94, "EN ÇOK SÖYLEDİĞİ KELİMELER", C_MOR);
    yazi(B, km === "" ? "§8Yeterli sohbet kaydı yok." : km, CX + 190, 164, 168, 76);
}
```

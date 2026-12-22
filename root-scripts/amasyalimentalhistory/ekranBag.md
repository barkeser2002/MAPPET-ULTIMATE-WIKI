# amasyalimentalhistory.js — ekranBag() (satır 1421)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranBag-2.md)

```javascript
// =====================================================================
//   EKRAN: BAĞLANTI
// =====================================================================
function ekranBag(B)
{
    var c = B.c, p = B.p, st = PS(p);
    var ad = metin(st.getString("mh_hedef"));
    var h = ad !== "" ? oyuncuBul(c, ad) : null;
    var tarama = Number(st.getNumber("mh_tarama"));
    var tamam = Number(st.getNumber("mh_tamam")) === 1;
    var direniyor = simdi() - Number(st.getNumber("mh_direnc_son")) < 4000 && !tamam;

    // durum kartı
    kart(B, CX, 36, 176, 124, "MAKİNE DURUMU", ad !== "" ? C_YESIL : C_SOLUK);

    if (ad !== "")
    {
        var sure = simdi() - Number(st.getNumber("mh_bas"));
        var sev = etkinSeviye(c, ad, opCap(p));

        yazi(B, "§a● BAĞLI §8(" + metin(st.getString("mh_derin_ad")) + ")\n§7Denek: §f" + ad + "\n§7Mesafe: §f" + (h !== null ? sayi(mesafe(p, h), 1) + " blok" : "?") + "\n§7Süre: §f" + sureYaz(sure) +
            "\n§7Okunan seviye: §d" + GIZLILIK[sev] + (kalkanSeviyesi(ad) > 0 ? " §8(kalkan " + kalkanSeviyesi(ad) + ")" : ""), CX + 10, 50, 162, 52);
        etiket(B, direniyor ? "§c! DENEK DİRENİYOR !" : (tamam ? "§aTARAMA TAMAM" : "§dTarama: %" + Math.floor(tarama)), CX + 10, 104, 160, C_YAZI);
        cubuk(B, CX + 10, 118, 158, 7, tamam ? 100 : tarama, direniyor ? C_KIRMIZI : (tamam ? C_YESIL : C_MOR));
        dugme(B, tamam ? "Film Ekranını Aç" : "Bağlantıyı Kes", tamam ? "a_filme" : "a_kes", CX + 8, 130, tamam ? 76 : 160, 16, tamam ? C_MOR : C_KIRMIZI);
```

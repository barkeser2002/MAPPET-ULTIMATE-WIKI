# amasyalimentalhistory.js — ekranDosya() (satır 1669)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ekranDosya-2.md)

```javascript
// =====================================================================
//   EKRAN: KİMLİK DOSYASI
// =====================================================================
function ekranDosya(B)
{
    var c = B.c, st = PS(B.p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1)
    {
        kart(B, CX, 36, CW, 60, "KİMLİK DOSYASI", C_SOLUK);
        yazi(B, "§7Dosya, tarama tamamlanınca açılır.", CX + 10, 52, CW - 16, 30);

        return;
    }

    var sub = altSekmeler(B, [["genel", "Genel"], ["analiz", "Analiz"]], 34);

    if (sub === "analiz") { dosyaAnaliz(B, ad); return; }

    var h = oyuncuBul(c, ad);
    var m = metaOku(c, ad);
    var pr = athenaProfil(c, ad);
    var oturum = h !== null && Number(PS(h).getNumber("mh_oturum")) > 0 ? simdi() - Number(PS(h).getNumber("mh_oturum")) : 0;
    var an = anilar(c, ad);
    var sev = etkinSeviye(c, ad, opCap(B.p));
    var acik = 0;

    for (var i = 0; i < an.length; i++) if (an[i].gizli <= sev) acik++;

    var say = m.say || {};
    var gorev = h !== null ? gorevOlaylari(h) : [];
```

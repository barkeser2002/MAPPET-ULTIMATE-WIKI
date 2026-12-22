# amasyalimentalhistory.js — ekranArsiv() (satır 1884)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN: ARŞİV (kimlik dosyaları)
// =====================================================================
function ekranArsiv(B)
{
    var c = B.c;
    var l = arsivListe(c);
    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + l[i].hedef);

    var idx = secimListe(B, "q_ars", vals, CX, 36, 150, 208);
    var s = idx >= 0 ? arsivOku(c, l[idx].id) : null;

    kart(B, CX + 156, 36, 206, 208, s !== null ? "DOSYA: " + s.hedef.toUpperCase() : "ARŞİV", C_ALTIN);

    if (s === null)
    {
        yazi(B, "§7Arşivde dosya yok.\n§8Film ekranındaki 'Arşivle' butonu, o anki deneğin kimlik dosyasını buraya kaydeder; bağlantı bitse bile okuyabilirsin.", CX + 166, 54, 190, 100);

        return;
    }

    yazi(B, "§8" + tarih(s.t) + " • operatör: §f" + s.op + " §8• seviye " + s.sev + "\n\n" + s.ozet, CX + 166, 54, 190, 150);
    dugme(B, "Sohbete Yaz", "a_ars_yaz", CX + 164, 222, 90, 16, C_CYAN);
    dugme(B, "Sil", "a_ars_sil", CX + 258, 222, 98, 16, C_KIRMIZI);
}
```

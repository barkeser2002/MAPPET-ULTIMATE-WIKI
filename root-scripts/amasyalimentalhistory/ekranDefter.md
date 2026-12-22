# amasyalimentalhistory.js — ekranDefter() (satır 1974)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranDefter-2.md)

```javascript
// =====================================================================
//   EKRAN: KARAKTER ANI DEFTERİ (oyuncu kendi anıları)
// =====================================================================
function ekranDefter(B)
{
    var c = B.c, p = B.p;
    var ad = String(p.getName());
    var l = anilar(c, ad);

    l.sort(function (a, b) { return b.yil - a.yil; });

    var vals = [];

    for (var i = 0; i < l.length; i++) vals.push("#" + l[i].id + " " + (l[i].bast ? "██████ (bulanık)" : l[i].baslik));

    var idx = secimListe(B, "q_mani", vals, 8, 36, 150, 208);
    var s = idx >= 0 ? l[idx] : null;

    kart(B, 164, 36, 298, 68, s !== null ? "ANI" : "ANI DEFTERİ", C_MOR);

    if (s !== null)
    {
        if (s.bast) yazi(B, "§8██████████\n§7Bu anıyı hatırlamıyorsun... sanki biri zihninden silmiş gibi. Sadece bulanık bir his kalmış.", 174, 50, 284, 52);
        else yazi(B, "§6" + s.baslik + " §8(" + GIZLILIK[s.gizli] + ")\n§8" + (s.yil > 0 ? s.yil + " yıl önce" : "yakın geçmiş") + "\n§f" + kisalt(s.yazi, 150), 174, 50, 284, 52);
        dugme(B, "Sil", "a_ani_sil", 420, 40, 36, 14, C_KIRMIZI);
    }
    else
    {
        yazi(B, "§7Henüz anı yazmadın. Karakterinin geçmişini, sırlarını yaz; makineye bağlanırsan bunlar okunabilir.", 174, 50, 284, 52);
    }
```

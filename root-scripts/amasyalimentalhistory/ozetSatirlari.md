# amasyalimentalhistory.js — ozetSatirlari() (satır 2575)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozetSatirlari(c, sn)
{
    var ad = sn.ad;
    var m = metaOku(c, ad);
    var say = m.say || {};
    var an = anilar(c, ad);
    var sev = sn.film.seviye;
    var pr = athenaProfil(c, ad);
    var s = [];

    s.push("§7İlk adım: §f" + (m.ilk > 0 ? tarih(m.ilk) : "bilinmiyor") + " §7| Ölüm: §c" + (say.olum || 0) + " §7| Öldürme: §6" + (say.oldurme || 0) + " §7| Sicil: §f" + (say.ceza || 0));

    if (pr !== null) s.push("§7Efsane: §f" + (pr.efsane || "-") + " §7| Sülale: §f" + (pr.sulale || "-"));

    var okunan = 0;

    for (var i = 0; i < an.length; i++)
    {
        if (an[i].gizli <= sev)
        {
            okunan++;

            if (okunan <= 5) s.push("§d• " + (an[i].yil > 0 ? an[i].yil + " yıl önce" : "yakın geçmiş") + ": §f" + kisalt((an[i].bast ? "(bastırılmış) " : "") + an[i].baslik + " - " + an[i].yazi, 100));
        }
    }

    if (an.length - okunan > 0) s.push("§8" + (an.length - okunan) + " anı Zihin Kalkanı tarafından korunuyor.");

    var onemli = [];

    for (var j = 0; j < sn.film.kareler.length; j++) if (["olum", "oldurme", "ceza", "rp"].indexOf(sn.film.kareler[j].k) >= 0) onemli.push(sn.film.kareler[j]);

    for (var k = Math.max(0, onemli.length - 4); k < onemli.length; k++) s.push("§6• " + kisalt(onemli[k].zaman + " §f" + onemli[k].yazi, 110));

    return s;
}
```

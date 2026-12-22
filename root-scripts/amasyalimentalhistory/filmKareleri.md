# amasyalimentalhistory.js — filmKareleri() (satır 647)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](filmKareleri-2.md)

```javascript
// ---------------------------------------------------------------------
//  FİLM: sahneleri derler (anılar -> görevler -> zaman çizelgesi)
// ---------------------------------------------------------------------
function filmKareleri(c, hedefAd, hedefP, cap)
{
    var sev = etkinSeviye(c, hedefAd, cap);
    var kareler = [];
    var gizlenen = 0;
    var an = anilar(c, hedefAd);

    an.sort(function (a, b) { return b.yil - a.yil; });

    for (var i = 0; i < an.length; i++)
    {
        var zaman = an[i].yil > 0 ? an[i].yil + " yıl önce" : "yakın geçmiş";

        if (an[i].gizli > sev)
        {
            gizlenen++;
            kareler.push({ k: "sifreli", baslik: "██████████", yazi: "Bu anı Zihin Kalkanı tarafından korunuyor.\nGizlilik: " + GIZLILIK[an[i].gizli] + " (okumak için daha güçlü bir makine / daha derin tarama gerekir).", zaman: zaman, gizli: an[i].gizli });
        }
        else
        {
            var etiketi = (an[i].bast ? "(Bastırılmış) " : "") + (an[i].sahte ? "(Yerleştirilmiş) " : "");

            kareler.push({ k: "ani", baslik: etiketi + an[i].baslik, yazi: an[i].yazi, zaman: zaman, gizli: an[i].gizli });
        }
    }

    if (hedefP !== null)
    {
        var gl = gorevOlaylari(hedefP);

        for (var g = 0; g < gl.length; g++)
        {
            kareler.push({ k: "gorev", baslik: gl[g].bitti ? "Görevi tamamladı" : "Bir göreve girişti", yazi: "Görev kaydı: " + gl[g].id, zaman: "" });
        }
    }

    var ev = olaylariOku(c, hedefAd).concat(athenaOlaylari(c, hedefAd));

    ev.sort(function (x, y) { return x.t - y.t; });
```

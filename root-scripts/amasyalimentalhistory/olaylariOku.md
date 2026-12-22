# amasyalimentalhistory.js — olaylariOku() (satır 322)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function olaylariOku(c, ad)
{
    var m = metaOku(c, ad);
    var st = SS(c);
    var hepsi = [];
    var akislar = ["o", "r"];

    for (var a = 0; a < akislar.length; a++)
    {
        var akis = akislar[a];
        var tut = Math.ceil((akis === "o" ? AYAR.onemliKap : AYAR.rutinKap) / PARCA);

        for (var n = Math.max(0, m[akis] - tut); n <= m[akis]; n++)
        {
            var arr = jparse(st.getString(parcaAnahtar(ad, akis, n)), []);

            for (var i = 0; i < arr.length; i++) hepsi.push(arr[i]);
        }
    }

    hepsi.sort(function (x, y) { return x.t - y.t; });

    return hepsi;
}
```

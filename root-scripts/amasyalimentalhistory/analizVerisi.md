# amasyalimentalhistory.js — analizVerisi() (satır 735)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function analizVerisi(c, ad)
{
    var ev = olaylariOku(c, ad);
    var gunler = [];
    var yerler = {};
    var kelimeler = {};
    var simdiMs = simdi();

    for (var g = 0; g < 14; g++) gunler.push(0);

    for (var i = 0; i < ev.length; i++)
    {
        var gun = Math.floor((simdiMs - ev[i].t) / 86400000);

        if (gun >= 0 && gun < 14) gunler[13 - gun]++;

        if (ev[i].k === "mekan")
        {
            var y = String(ev[i].m).replace(/^.*: /, "").replace(/\.$/, "");

            yerler[y] = (yerler[y] || 0) + 1;
        }
        else if (ev[i].k === "sohbet")
        {
            var ks = trKucuk(String(ev[i].m).replace(/["']/g, "")).split(/[^a-zçğıöşü0-9]+/);

            for (var j = 0; j < ks.length; j++)
            {
                if (ks[j].length >= 4 && DURAK.indexOf(ks[j]) < 0) kelimeler[ks[j]] = (kelimeler[ks[j]] || 0) + 1;
            }
        }
    }

    function sirala(o, n)
    {
        var a = [];

        for (var k in o) a.push([k, o[k]]);

        a.sort(function (x, y) { return y[1] - x[1]; });

        return a.slice(0, n);
    }

    return { gunler: gunler, yerler: sirala(yerler, 5), kelimeler: sirala(kelimeler, 6), toplam: ev.length };
}
```

# amasyalimentalhistory.js — filtreliKareler() (satır 697)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function filtreliKareler(kareler, filtre, ara)
{
    if (filtre === "ara")
    {
        var kelime = sadelestir(ara || "");

        if (kelime === "") return kareler;

        var sonuc = [];

        for (var q = 0; q < kareler.length; q++)
        {
            if (kareler[q].k === "sifreli") continue;

            if (sadelestir(kareler[q].baslik + " " + kareler[q].yazi).indexOf(kelime) >= 0) sonuc.push(kareler[q]);
        }

        return sonuc;
    }

    var f = null;

    for (var i = 0; i < FILTRELER.length; i++) if (FILTRELER[i][0] === filtre) f = FILTRELER[i][2];

    if (f === null) return kareler;

    var y = [];

    for (var j = 0; j < kareler.length; j++) if (f.indexOf(kareler[j].k) >= 0) y.push(kareler[j]);

    return y;
}
```

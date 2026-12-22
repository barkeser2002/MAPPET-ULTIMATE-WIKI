# kilik.js — kisileriOku() (satır 254)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// Listeyi okur: [{ad, morf, cevrimici}]
function kisileriOku(c)
{
    var sv = c.getServer().getStates();
    var ham = durumOku(sv, "son_liste");
    var isimler = [];

    try { if (ham !== "") isimler = JSON.parse(ham); } catch (e) { isimler = []; }

    var sonuc = [];

    for (var i = 0; i < isimler.length; i++)
    {
        var ad = String(isimler[i]);
        var morf = durumOku(sv, "son_" + ad);
        var cevrimici = false;

        try { cevrimici = c.getServer().getPlayer(ad) !== null; } catch (e) {}

        if (morf === "") continue;

        sonuc.push({ ad: ad, morf: morf, cevrimici: cevrimici });
    }

    sonuc.sort(function (a, b) { return a.ad.toLowerCase() < b.ad.toLowerCase() ? -1 : 1; });

    return sonuc;
}
```

# zamankontrol.js — istisnaYaz() (satır 313)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function istisnaYaz(c, adlar)
{
    var temiz = [];
    var goruldu = {};

    for (var i = 0; i < adlar.length; i++)
    {
        var t = String(adlar[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "" && !goruldu[lc(t)]) { temiz.push(t); goruldu[lc(t)] = true; }
    }

    c.getServer().getStates().setString("etkilenmeyenler", temiz.join(", "));

    return temiz;
}
```

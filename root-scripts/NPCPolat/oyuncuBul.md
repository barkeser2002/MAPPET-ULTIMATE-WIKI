# NPCPolat.js — oyuncuBul() (satır 522)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// İsimle oyuncu bulur: tam eşleşme, büyük/küçük harf fark etmez, olmazsa baş harflerle
function oyuncuBul(c, isim)
{
    var server = c.getServer();
    var p = null;

    try { p = server.getPlayer(isim); } catch (err) {}

    if (p !== null && p !== undefined) return p;

    var kucuk = String(isim).toLowerCase();

    try
    {
        var liste = server.getAllPlayers();
        var kismi = null;

        for each (var o in liste)
        {
            var ad = String(o.getName()).toLowerCase();

            if (ad === kucuk) return o;
            if (kismi === null && ad.indexOf(kucuk) === 0) kismi = o;
        }

        return kismi;
    }
    catch (err) {}

    return null;
}
```

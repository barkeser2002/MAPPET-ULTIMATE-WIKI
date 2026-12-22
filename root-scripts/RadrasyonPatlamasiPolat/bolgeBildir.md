# RadrasyonPatlamasiPolat.js — bolgeBildir() (satır 532)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Patlama bölgesindeki HER oyuncuya: ekranda yeşil kalın yazı + olay komutu (op'si olmasa bile)
function bolgeBildir(c, cx, cy, cz, r)
{
    var json = '{"text":"' + EKRAN_YAZI + '","color":"green","bold":true}';

    for each (var o in c.getServer().getAllPlayers())
    {
        try
        {
            var pos = o.getPosition();
            var dx = pos.x - cx;
            var dy = pos.y - cy;
            var dz = pos.z - cz;

            if (dx * dx + dz * dz > r * r) continue;
            if (dy < -8 || dy > PARCACIK_YUKSEK + 6) continue;

            var ad = String(o.getName());

            if (muafMi(ad)) continue; // muaf oyuncuya hiçbir şey yapılmaz

            c.executeCommand("title " + ad + " times 5 50 15");
            c.executeCommand("title " + ad + " title " + json);

            // Komutu OYUNCU adına, script yetkisiyle çalıştır (oyuncunun op'u olması gerekmez)
            if (c.executeCommand("execute " + ad + " ~ ~ ~ " + OLAY_KOMUTU) < 1)
            {
                o.executeCommand(OLAY_KOMUTU); // yedek: oyuncunun kendi yetkisiyle
            }
        }
        catch (e) {}
    }
}
```

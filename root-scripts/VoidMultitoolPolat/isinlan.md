# VoidMultitoolPolat.js — isinlan() (satır 143)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuyu konuma + bakış yönüne ışınlar.
// /tp komutu birincil: istemciye gerçek ışınlanma paketi gönderir (spectator'da da çalışır).
// Komut başarısız olursa setPosition/setRotations denenir.
function isinlan(c, player, x, y, z, pitch, yaw, yawHead)
{
    var basarili = false;

    try
    {
        var r = c.executeCommand("/tp " + player.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " " + pitch.toFixed(1));

        basarili = r > 0;
        debug(player, "/tp sonucu: " + r);
    }
    catch (err)
    {
        hataYaz("isinlan (/tp)", err);
    }

    if (!basarili)
    {
        try
        {
            player.setPosition(x, y, z);
            player.setRotations(pitch, yaw, yawHead);
            debug(player, "/tp olmadı, setPosition kullanıldı");
        }
        catch (err)
        {
            hataYaz("isinlan (setPosition/setRotations)", err);
        }
    }
}
```

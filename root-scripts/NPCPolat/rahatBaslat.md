# NPCPolat.js — rahatBaslat() (satır 3386)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// "rahat!" komutu: dizilim noktasını komutanın bakış yönüne göre sabitler ve döngüyü başlatır
function rahatBaslat(c, bots)
{
    var player = c.getSubject();
    var states = player.getStates();
    var pos = player.getPosition();
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;

    // Takip / koruma / saldır döngüsünü durdurur ve yeni döngü kimliği verir
    // (başka bir komut gelirse rahat döngüsü de kendiliğinden biter)
    modBaslat(c, "dur", "");

    for (var i = 0; i < bots.length; i++)
    {
        yolu_temizle(bots[i]);
    }

    c.setValue("rloop", states.getNumber(KEY_LOOP));
    c.setValue("rax", pos.x);
    c.setValue("ray", pos.y);
    c.setValue("raz", pos.z);
    c.setValue("rfx", fx);
    c.setValue("rfz", fz);
    c.setValue("rn", 0);

    player.send("§a" + bots.length + " bot " + RAHAT_SIRA + "'lu sıralar halinde diziliyor...");

    c.scheduleScript("rahatTick", 1);
}
```

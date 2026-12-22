# NPCPolat.js — skiniKaydetVeUygula() (satır 2774)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Verilen skin yolunu state'e kaydeder (yeni doğacak botlar için) ve
// ŞU AN YAŞAYAN tüm botlara uygular. kaynak: "morph" / "hesap" / "manuel" -> sadece mesaj seçimi için.
function skiniKaydetVeUygula(c, yol, kaynak)
{
    var player = c.getSubject();
    var states = player.getStates();

    states.setString(KEY_SKIN, yol);

    var bots = getBots(c);
    var basarili = 0;

    for (var i = 0; i < bots.length; i++)
    {
        if (skinUygula(bots[i], yol)) basarili++;
    }

    if (kaynak === "morph")
    {
        player.send("§aMorph skinin bota kopyalandı! Artık §fbotspawn! §ayazabilirsin.");
    }
    else if (kaynak === "hesap")
    {
        player.send("§eAktif bir morph bulamadım, bu yüzden Minecraft hesap skinini kopyaladım.");
    }
    else
    {
        player.send("§aBot Güncellendi! Artık §fbotspawn! §ayazabilirsin.");
    }

    if (bots.length > 0 && basarili === 0)
    {
        player.send("§cSkin uygulanamadı. Hata: §7" + SKIN_HATA);
        player.send("§eBu hata mesajını bana yaz, ona göre düzelteyim.");

        return { basarili: false };
    }

    return { basarili: true };
}
```

# NPCPolat.js — esyaHandler() (satır 2433)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](esyaHandler.md)

```javascript
    if (kaydedilen.length === 0)
    {
        if (kitVarMi(botKit(player)))
        {
            durumYaz(uiContext, "§e● Değişiklik yok, kayıtlı parçalar zaten duruyor.", 0xffff55);
        }
        else
        {
            durumYaz(uiContext, "§c● Önce bir slota tıklayıp eşya seç!", 0xff5555);
        }

        return;
    }

    // Şu an yaşayan botlara da hemen giydir
    kitiTumBotlaraUygula(c, botKit(player));

    // Yeşil yazı
    durumYaz(uiContext, "§a● Kaydedildi!", 0x55ff55);
    player.send("§a● Kaydedildi! §7(" + kaydedilen.join(", ") + ") Artık §fbotspawn! §7ile doğan botlar bunlarla hazır gelecek.");
}
```

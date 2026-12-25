# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/10 · [sonraki](icerik-api-2.md)

Bir script artık event, fonksiyon, arayüz, HUD, diyalog ve video kaydedebilir; sunucu ve Forge tetiklerine adım ekleyebilir. Eskiden bunların hepsi panelde elle hazırlanırdı. Kurulumu bir script'e yazınca aynı düzeni başka bir dünyada yeniden elle kurman gerekmez.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

Bu script bir event oluşturur ve oyuncu girişine bağlar. Her sunucu açılışında çalışabilir: aynı şeyi ikinci kez eklemez.

```javascript
function main(c)
{
    var server = c.getServer();

    server.getEvents().set("hosgeldin", mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .timer(40)
        .command("/tell @s İyi oyunlar"));

    server.getSettings().getTrigger("player_login").addEvent({
        key: "hosgeldin",
        event: "hosgeldin"
    });
}
```

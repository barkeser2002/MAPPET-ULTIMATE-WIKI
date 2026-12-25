# IScriptServer.getEvents

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getEvents()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kayıtlı eventleri yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür. Event kurmak için `mappet.createEventBuilder()` kullanılır.

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    server.getEvents().set("hosgeldin", mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .timer(40)
        .command("/tell @s İyi oyunlar"));

    server.getSettings().getTrigger("player_login").addEvent({key: "hosgeldin", event: "hosgeldin"});
}
```

Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)

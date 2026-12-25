# IMappetEventBuilder: giriş

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Eventi adım adım kuran nesne. Adımlar yazdığın sırayla çalışır.

Nasıl alınır: `mappet.createEventBuilder()`

```javascript
function main(c)
{
    var server = c.getServer();

    server.getEvents().set("hosgeldin", mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .timer(40)
        .condition("state(\"seviye\", subject) >= 5",
            mappet.createEventBuilder().command("/tell @s Usta girişi açık"),
            mappet.createEventBuilder().command("/tell @s Seviyen henüz düşük")));

    server.getSettings().getTrigger("player_login").addEvent({key: "hosgeldin", event: "hosgeldin"});
}
```

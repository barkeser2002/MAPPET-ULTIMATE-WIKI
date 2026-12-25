# IMappetTrigger.addEvent

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addEvent(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bir eventi çalıştıran adım ekler.

- `event` (zorunlu): eventin adı; önceden oluşturulmuş olmalı
- `data`: evente giden değerler

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    server.getEvents().set("hosgeldin", mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\""));

    server.getSettings().getTrigger("player_login").addEvent({
        key: "hosgeldin",
        event: "hosgeldin"
    });
}
```

# IMappetEventBuilder.event

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder event(String event)
IMappetEventBuilder event(String event, Object data)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Başka bir eventi çalıştıran adım ekler. İstersen veri de verirsin; kuralları `script` adımındaki gibidir.

O event henüz yoksa hata gelmez, sonradan oluşturabilirsin.

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    events.set("odul", mappet.createEventBuilder().command("/give @s minecraft:diamond"));
    events.set("gorev_bitti", mappet.createEventBuilder()
        .command("/title @s title \"Görev bitti\"")
        .event("odul"));
}
```

# IScriptFactory.createEventBuilder

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder createEventBuilder()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Eventi adım adım kuran nesneyi ([IMappetEventBuilder](../IMappetEventBuilder/index.md)) döndürür. Kurduğun eventi `getEvents().set(ad, kurucu)` ile kaydet.

`condition` adımının kolları da bu yöntemle yapılan ayrı kuruculardır.

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("odul", mappet.createEventBuilder()
        .command("/give @s minecraft:diamond")
        .timer(20)
        .command("/tell @s Ödülün verildi"));
}
```

Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)

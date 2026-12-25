# IScriptFactory.createFunctionBuilder

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder createFunctionBuilder()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Paneldeki görsel fonksiyonları kuran nesneyi ([IMappetFunctionBuilder](../IMappetFunctionBuilder/index.md)) döndürür. Event kurucunun bütün adımları burada da vardır.

Kurduğun fonksiyonu `getFunctions().set(ad, kurucu)` ile kaydet, `c.executeFunction(ad, veri)` ile çağır.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("topla", mappet.createFunctionBuilder()
        .inputs("a, b")
        .returnValue("a + b"));

    c.send("Toplam: " + c.executeFunction("topla", "{a: 3, b: 4}"));
}
```

Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)

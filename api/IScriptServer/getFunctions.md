# IScriptServer.getFunctions

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetContent getFunctions()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Paneldeki görsel fonksiyonları yöneten nesneyi ([IMappetContent](../IMappetContent/index.md)) döndürür. Fonksiyon kurmak için `mappet.createFunctionBuilder()` kullanılır.

Kaydedilen fonksiyon `c.executeFunction(ad, veri)` ile çağrılır.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("puan", mappet.createFunctionBuilder()
        .inputs("seviye")
        .returnValue("seviye * 10 + 5"));

    c.send("Puan: " + c.executeFunction("puan", "{seviye: 4}")); // 45
}
```

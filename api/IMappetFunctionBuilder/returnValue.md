# IMappetFunctionBuilder.returnValue

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder returnValue(String expression)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Fonksiyonu bitirir ve ifadenin sonucunu döndürür. Panelde “Döndür” düğümüdür.

Son adım olmalı; arkasına adım eklersen hata gelir. Çağırırken veri metin olarak verilir: `"{seviye: 4}"`.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("puan", mappet.createFunctionBuilder()
        .inputs("seviye")
        .setVariable("taban", "seviye * 10")
        .returnValue("taban + 5"));

    c.send("Puan: " + c.executeFunction("puan", "{seviye: 4}")); // 45
}
```

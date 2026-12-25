# IMappetFunctionBuilder.inputs

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder inputs(String inputs)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Girdi adlarını virgülle ayırarak yazar. Panelde “Girdiler” alanında görünür.

Girdinin değeri, fonksiyonu çağırırken verilen veriden gelir ve ifadelerde adıyla kullanılır.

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

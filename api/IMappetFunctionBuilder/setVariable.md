# IMappetFunctionBuilder.setVariable

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder setVariable(String variable, String expression)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İfadeyi hesaplar ve sonucunu bir değişkene yazar. Sonraki adımlar değişkeni adıyla kullanır.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("hasar", mappet.createFunctionBuilder()
        .inputs("guc, zirh")
        .setVariable("ham", "guc * 3")
        .setVariable("net", "ham - zirh")
        .returnValue("net"));

    c.send("Hasar: " + c.executeFunction("hasar", "{guc: 5, zirh: 4}")); // 11
}
```

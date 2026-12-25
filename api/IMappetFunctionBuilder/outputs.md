# IMappetFunctionBuilder.outputs

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder outputs(String outputs)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Çıktı adlarını virgülle ayırarak yazar. Yalnız panelde, “Çıktılar” alanında bilgi olarak görünür.

Sonucu döndüren adım `returnValue`'dur.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("puan", mappet.createFunctionBuilder()
        .inputs("seviye")
        .outputs("sonuc")
        .returnValue("seviye * 10"));
}
```

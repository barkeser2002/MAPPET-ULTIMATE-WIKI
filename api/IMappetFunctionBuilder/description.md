# IMappetFunctionBuilder.description

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder description(String description)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Fonksiyonun açıklamasını yazar. Panelde “Açıklama” alanında görünür.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("iki_kat", mappet.createFunctionBuilder()
        .description("Sayıyı ikiyle çarpar")
        .inputs("sayi")
        .returnValue("sayi * 2"));
}
```

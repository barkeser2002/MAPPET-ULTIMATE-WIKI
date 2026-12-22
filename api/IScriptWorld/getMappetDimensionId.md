# IScriptWorld.getMappetDimensionId

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getMappetDimensionId()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dünyanın Mappet boyutu kimliğini döndürür. Normal dünyada, Nether'da, End'de ve başka modların boyutlarında boş metin gelir.

## Örnek

```javascript
function main(c)
{
    var id = c.getWorld().getMappetDimensionId();

    c.getSubject().send(id ? "Bulunduğun boyut: " + id : "Bir Mappet boyutunda değilsin.");
}
```

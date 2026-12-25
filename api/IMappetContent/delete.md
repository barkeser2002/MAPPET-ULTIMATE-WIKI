# IMappetContent.delete

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean delete(String id)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriği siler. Bu adda içerik yoksa `false` döner.

Silinen içerik geri gelmez; önce `copy` ile yedek alabilirsin. İçeriği kullanan tetikler olduğu gibi kalır.

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    if (events.delete("gorev/yedek")) c.send("Yedek silindi.");
    else c.send("Yedek zaten yok.");
}
```

# IMappetContent.deleteFolder

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean deleteFolder(String folder)
boolean deleteFolder(String folder, boolean withContent)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Klasörü siler. Klasör yoksa `false` döner.

- Tek parametreyle yalnız boş klasör silinir; doluysa hata verir
- İkinci parametre `true` ise içindeki **her şey** de silinir ve geri gelmez

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    if (events.hasFolder("deneme") && events.keys("deneme").size() === 0)
    {
        events.deleteFolder("deneme");
    }
}
```

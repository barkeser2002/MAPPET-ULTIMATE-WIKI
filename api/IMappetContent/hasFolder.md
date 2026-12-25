# IMappetContent.hasFolder

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasFolder(String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu klasör var mı, söyler.

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    if (events.hasFolder("gorev")) c.send(events.keys("gorev").size() + " görev eventi var");
}
```

# IMappetContent.createFolder

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean createFolder(String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Klasör oluşturur; üstündeki klasörler yoksa onları da açar. Klasör zaten varsa `false` döner, hata vermez.

Eventler için kısa yolu: [`server.createEventFolder`](../IScriptServer/createEventFolder.md).

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    events.createFolder("gorev/yan");
    events.set("gorev/yan/basla", mappet.createEventBuilder().command("/say Yan görev"));
}
```

# IScriptServer.createEventFolder

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean createEventFolder(String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Event klasörü oluşturur; zaten varsa `false` döner. `getEvents().createFolder(klasör)` için kısa yoldur.

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    server.createEventFolder("gorev");
    server.getEvents().set("gorev/basla", mappet.createEventBuilder().command("/say Görev başladı"));
}
```

# IScriptServer.createEvent

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void createEvent(String id, Object content)
void createEvent(String id, Object content, String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Yeni event oluşturur. `getEvents().create(...)` için kısa yoldur.

Ad doluysa ya da klasör yoksa hata verir. Her açılışta çalışan kurulum scriptinde bunun yerine `getEvents().set(...)` kullan. İçerik bir kurucu, NBT ya da JS nesnesi olur; ad kuralları [create](../IMappetContent/create.md) sayfasındadır.

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    server.createEventFolder("gorev");

    if (!server.getEvents().has("gorev/basla"))
    {
        server.createEvent("basla", mappet.createEventBuilder().command("/say Görev başladı"), "gorev");
    }
}
```

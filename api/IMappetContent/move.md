# IMappetContent.move

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void move(String id, String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriği adını koruyarak bir klasöre taşır. Boş metin (`""`) ana klasördür.

Klasör önceden var olmalı. Hedefte aynı ad varsa hata verir. Eski adı kullanan tetikler güncellenmez.

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    events.createFolder("gorev");

    if (events.has("basla") && !events.has("gorev/basla"))
    {
        events.move("basla", "gorev"); // yeni adı: gorev/basla
    }
}
```

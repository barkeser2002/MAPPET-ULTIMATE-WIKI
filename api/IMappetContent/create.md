# IMappetContent.create

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void create(String id, Object content)
void create(String id, Object content, String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Yeni içerik oluşturur. Ad doluysa hata verir; üzerine yazmak için `set` kullan.

- Klasörü adın içine yaz (`"gorev/basla"`) ya da üçüncü parametreyle ver
- Klasör önceden var olmalı; yoksa hata verir. Böylece yanlış yazılan ad yeni klasör açmaz
- Ad en çok 200 karakterdir ve şunları içeremez: `\ : * ? " < > |`
- Adın hiçbir parçası boş olamaz, nokta ya da boşlukla başlayıp bitemez

Kısa yolu: [`server.createEvent`](../IScriptServer/createEvent.md).

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    events.createFolder("gorev");

    if (!events.has("gorev/basla"))
    {
        events.create("basla", mappet.createEventBuilder()
            .command("/say Görev başladı"), "gorev");
    }
}
```

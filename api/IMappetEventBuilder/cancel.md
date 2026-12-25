# IMappetEventBuilder.cancel

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder cancel()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Eventi başlatan olayı iptal eder: blok kırma, sohbet mesajı gibi.

- Son adım olmalı; arkasına adım eklersen hata gelir. Koşula bağlamak için `condition` kolunun içine koy
- Yalnız iptal edilebilen tetiklerde işe yarar
- `timer` adımından sonra etkisi yoktur, çünkü olay çoktan bitmiştir

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    // Seviyesi 5'ten düşük olan blok kıramasın
    server.getEvents().set("kirma", mappet.createEventBuilder()
        .condition("state(\"seviye\", subject) < 5", mappet.createEventBuilder().cancel()));

    server.getSettings().getTrigger("block_break").addEvent({key: "kirma", event: "kirma"});
}
```

# IMappetContent.rename

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void rename(String id, String newId)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriğin adını değiştirir. Yeni ad başka bir klasörde de olabilir; klasör önceden var olmalı.

- Kaynak yoksa ya da yeni ad doluysa hata verir
- Eski adı kullanan tetikler ve eventler **güncellenmez**; onları sen düzelt

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();
    var giris = c.getServer().getSettings().getTrigger("player_login");

    if (events.has("hosgeldin") && !events.has("karsilama"))
    {
        events.rename("hosgeldin", "karsilama");

        // Eski adı kullanan tetik adımını da düzelt
        if (giris.has("hosgeldin")) giris.update("hosgeldin", {event: "karsilama"});
    }
}
```

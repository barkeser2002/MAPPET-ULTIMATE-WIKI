# IMappetContent.renameFolder

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void renameFolder(String folder, String newFolder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Klasörün adını içindekilerle birlikte değiştirir.

Klasör yoksa, yeni ad doluysa ya da klasör kendi içine taşınmak istenirse hata verir. Eski adları kullanan tetikler güncellenmez.

## Örnek

```javascript
function main(c)
{
    var events = c.getServer().getEvents();

    if (events.hasFolder("gorev") && !events.hasFolder("gorevler"))
    {
        events.renameFolder("gorev", "gorevler");
    }
}
```

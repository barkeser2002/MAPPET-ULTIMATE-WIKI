# IMappetContent.getFolders

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getFolders()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bütün klasörleri sıralı liste olarak döndürür; boş klasörler de girer. Adların sonunda `/` olmaz.

## Örnek

```javascript
function main(c)
{
    var klasorler = c.getServer().getEvents().getFolders();

    for (var i = 0; i < klasorler.size(); i++)
    {
        c.send("Klasör: " + klasorler.get(i));
    }
}
```

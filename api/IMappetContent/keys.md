# IMappetContent.keys

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> keys()
List<String> keys(String folder)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu türdeki bütün adları sıralı liste olarak döndürür. Klasör verirsen yalnız o klasördekiler gelir.

- Alt klasörlerin içindekiler de listeye girer
- Klasör yoksa hata verir; önce `hasFolder` ile sor
- Boş klasörler burada görünmez, onlar için `getFolders` kullan

## Örnek

```javascript
function main(c)
{
    var adlar = c.getServer().getEvents().keys();

    c.send(adlar.size() + " event var");

    for (var i = 0; i < adlar.size(); i++)
    {
        c.send(adlar.get(i));
    }
}
```

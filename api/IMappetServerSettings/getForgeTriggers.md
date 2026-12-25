# IMappetServerSettings.getForgeTriggers

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getForgeTriggers()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Tetiği olan Forge olaylarının sınıf adlarını döndürür. Panelden eklenenler de listededir.

## Örnek

```javascript
function main(c)
{
    var olaylar = c.getServer().getSettings().getForgeTriggers();

    for (var i = 0; i < olaylar.size(); i++)
    {
        c.send(olaylar.get(i));
    }
}
```

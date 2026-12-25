# IMappetTrigger.keys

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> keys()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Scriptlerin eklediği adımların `key` adlarını döndürür. Panelden eklenen adımların adı olmadığı için listede yer almaz.

## Örnek

```javascript
function main(c)
{
    var adlar = c.getServer().getSettings().getTrigger("player_login").keys();

    for (var i = 0; i < adlar.size(); i++)
    {
        c.send(adlar.get(i));
    }
}
```

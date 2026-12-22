# IMappetQuests.getIds

[← IMappetQuests](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Set<String> getIds()
```

Oyuncudaki görevlerin kimliklerini Java `Set` olarak döndürür.

Küme canlıdır: gezerken `add`, `complete` ya da `decline` çağırırsan hata oluşur.

## Örnek

```javascript
function main(c)
{
    var it = c.getSubject().getQuests().getIds().iterator();

    while (it.hasNext()) c.getSubject().send("- " + it.next());
}
```

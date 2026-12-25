# IMappetTrigger.remove

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean remove(String key)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu `key` ile eklenmiş adımı siler; böyle bir adım yoksa `false` döner. Panelden eklenen adımlar silinemez.

## Örnek

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    if (giris.remove("selam")) c.send("Karşılama kapatıldı.");
}
```

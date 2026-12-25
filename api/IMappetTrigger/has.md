# IMappetTrigger.has

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String key)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu `key` ile eklenmiş bir script adımı var mı, söyler.

## Örnek

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    c.send(giris.has("selam") ? "Karşılama açık" : "Karşılama kapalı");
}
```

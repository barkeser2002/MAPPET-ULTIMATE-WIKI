# IMappetContent.has

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(String id)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu adda bir içerik var mı, söyler. Boş ya da `null` ad için `false` döner.

## Örnek

```javascript
function main(c)
{
    var huds = c.getServer().getHUDs();

    if (huds.has("boss")) c.getPlayer().setupHUD("boss");
    else c.send("boss adlı HUD yok.");
}
```

# IScriptPlayer.teleportBack

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean teleportBack()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyuncuyu `teleportToDimension` ile ayrıldığı yere geri götürür ve dönüş noktasını siler. Kayıtlı nokta yoksa `false` döner.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportBack()) p.teleportToOverworld();
}
```

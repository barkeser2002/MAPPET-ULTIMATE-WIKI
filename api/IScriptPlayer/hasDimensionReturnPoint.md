# IScriptPlayer.hasDimensionReturnPoint

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasDimensionReturnPoint()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyuncunun `teleportBack` ile dönebileceği kayıtlı bir yer var mı, söyler.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send(p.hasDimensionReturnPoint() ? "Geri dönebilirsin." : "Kayıtlı dönüş noktan yok.");
}
```

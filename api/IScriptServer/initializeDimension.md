# IScriptServer.initializeDimension

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean initializeDimension(String dimensionId)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Mappet boyutunu oyuncu göndermeden önce yükler; hazırsa `true` döner. Boyut tanımlı değilse, kapalıysa ya da numarası 0, -1 veya 1 ise `false` döner.

`getWorld("kimlik")` ve `teleportToDimension` boyutu zaten yükler, ayrıca çağırman gerekmez.

## Örnek

```javascript
function main(c)
{
    if (!c.getServer().initializeDimension("ruya")) c.getSubject().send("Boyut yüklenemedi.");
}
```

# IScriptServer.hasMappetDimension

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasMappetDimension(String dimensionId)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bu kimlikte bir Mappet boyutu tanımlı mı, söyler. Boyutun açık ya da yüklü olduğunu göstermez.

## Örnek

```javascript
function main(c)
{
    if (!c.getServer().hasMappetDimension("ruya")) c.getSubject().send("Rüya boyutu tanımlı değil.");
}
```

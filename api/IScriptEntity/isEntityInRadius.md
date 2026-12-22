# IScriptEntity.isEntityInRadius

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isEntityInRadius(IScriptEntity entity, double radius)
```

Başka bir varlık verilen yarıçapın içinde mi, söyler.

## Örnek

```javascript
function main(c)
{
    var p = c.getServer().getPlayer("Notch");

    if (p && c.getSubject().isEntityInRadius(p, 10)) c.getSubject().send("Notch çok yakın!");
}
```

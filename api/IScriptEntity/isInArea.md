# IScriptEntity.isInArea

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isInArea(double x1, double y1, double z1, double x2, double y2, double z2)
```

İki köşe arasındaki kutuya değiyor mu, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().isInArea(0, 60, 0, 20, 80, 20)) c.getSubject().sendActionBar("§aGüvenli bölge");
}
```

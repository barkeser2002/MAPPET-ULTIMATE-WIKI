# IScriptEntity.isSame

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSame(IScriptEntity entity)
```

İki varlık aynı mı, söyler. `==` yerine bunu kullan: aynı varlık her çağrıda farklı bir sarmalayıcı nesneyle gelebilir.

## Örnek

```javascript
function main(c)
{
    var hedef = c.getSubject().rayTrace(16).getEntity();

    if (hedef && !hedef.isSame(c.getSubject())) hedef.setBurning(3);
}
```

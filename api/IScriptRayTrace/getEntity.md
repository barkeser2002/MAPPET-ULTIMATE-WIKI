# IScriptRayTrace.getEntity

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getEntity()
```

Çarpılan varlığı döndürür; varlığa çarpmadıysa `null`.

## Örnek

```javascript
function main(c)
{
    var hedef = c.getSubject().rayTrace(32).getEntity();

    if (hedef && hedef.isLivingBase()) hedef.damageAs(c.getSubject(), 4);
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)

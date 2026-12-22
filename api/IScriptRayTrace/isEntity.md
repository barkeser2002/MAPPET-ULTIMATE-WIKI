# IScriptRayTrace.isEntity

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isEntity()
```

Işın varlığa mı çarptı, söyler.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTrace(32);

    if (ray.isEntity()) c.getSubject().send("Hedef: " + ray.getEntity().getName());
}
```

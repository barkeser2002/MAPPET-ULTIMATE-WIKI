# IScriptRayTrace.isBlock

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isBlock()
```

Işın bloğa mı çarptı, söyler.

## Örnek

```javascript
function main(c)
{
    var ray = c.getSubject().rayTrace(32);

    if (ray.isBlock()) c.getSubject().send("Blok: " + ray.getBlock().toArrayString());
}
```

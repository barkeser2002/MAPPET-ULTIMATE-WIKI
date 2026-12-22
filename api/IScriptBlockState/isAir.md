# IScriptBlockState.isAir

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAir()
```

Blok hava mı, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getWorld().getBlock(100, 65, 200).isAir()) c.getSubject().send("Üstü boş.");
}
```

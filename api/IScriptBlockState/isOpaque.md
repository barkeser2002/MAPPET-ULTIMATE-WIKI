# IScriptBlockState.isOpaque

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isOpaque()
```

Blok tam boyutlu ve saydam olmayan bir küp mü, söyler. Cam, basamak ve çit `false` verir.

## Örnek

```javascript
function main(c)
{
    if (c.getWorld().getBlock(100, 64, 200).isOpaque()) c.getSubject().send("Dolu blok.");
}
```

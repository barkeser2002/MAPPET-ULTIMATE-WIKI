# IScriptBlockState.isSame

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSame(IScriptBlockState state)
```

Kimlik ve meta aynı mı, söyler.

## Örnek

```javascript
function main(c)
{
    var kirmizi = mappet.createBlockState("minecraft:wool", 14);

    if (c.getWorld().getBlock(100, 64, 200).isSame(kirmizi)) c.getSubject().send("Kırmızı yün!");
}
```

# IScriptBlockState.isSameBlock

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSameBlock(IScriptBlockState state)
```

Yalnızca blok türünü karşılaştırır; meta farkını yok sayar.

## Örnek

```javascript
function main(c)
{
    var yun = mappet.createBlockState("minecraft:wool");

    if (c.getWorld().getBlock(100, 64, 200).isSameBlock(yun)) c.getSubject().send("Bir yün, rengi önemsiz.");
}
```

# IScriptBlockState.getMeta

[← IScriptBlockState](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getMeta()
```

Meta değerini döndürür (0-15): yün rengi, taş türü, yön gibi alt bilgiler.

## Örnek

```javascript
function main(c)
{
    var blok = c.getWorld().getBlock(100, 64, 200);

    c.getSubject().send(blok.getBlockId() + ":" + blok.getMeta());
}
```

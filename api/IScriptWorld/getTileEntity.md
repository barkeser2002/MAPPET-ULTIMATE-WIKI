# IScriptWorld.getTileEntity

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptTileEntity getTileEntity(int x, int y, int z)
```

Noktadaki tile entity'yi ([IScriptTileEntity](../IScriptTileEntity/index.md)) döndürür; yoksa `null`.

## Örnek

```javascript
function main(c)
{
    var te = c.getWorld().getTileEntity(100, 64, 200);

    if (te) c.getSubject().send(te.getId() + ": " + te.getData().stringify());
}
```

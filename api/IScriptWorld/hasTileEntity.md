# IScriptWorld.hasTileEntity

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasTileEntity(int x, int y, int z)
```

Noktada tile entity (sandık, tabela, model bloğu, Mappet bölge bloğu) var mı, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getWorld().hasTileEntity(100, 64, 200)) c.getSubject().send("Burada verisi olan bir blok var.");
}
```

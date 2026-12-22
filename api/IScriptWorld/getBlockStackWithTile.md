# IScriptWorld.getBlockStackWithTile

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getBlockStackWithTile(int x, int y, int z)
```

Noktadaki bloğu, içindeki veriyle birlikte eşya yığını olarak döndürür (Ctrl + orta tık gibi). Dolu sandığı eşyaya çevirmek için kullanılır.

## Örnek

```javascript
function main(c)
{
    var esya = c.getWorld().getBlockStackWithTile(100, 64, 200);

    if (!esya.isEmpty()) c.getSubject().giveItem(esya);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)

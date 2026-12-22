# IScriptServer.getWorld

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptWorld getWorld(int dimension)
```

Boyut numarasıyla dünyayı döndürür: 0 normal dünya, -1 Nether, 1 End.

## Örnek

```javascript
function main(c)
{
    var nether = c.getServer().getWorld(-1);

    print("Nether'da saat: " + nether.getTime());
}
```

Ayrıca bak: [IScriptWorld](../IScriptWorld/index.md)

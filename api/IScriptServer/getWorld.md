# IScriptServer.getWorld

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptWorld getWorld(int dimension)
IScriptWorld getWorld(String dimensionId)  // yeni sürüm
```

Dünyayı boyut numarasıyla ya da Mappet boyutunun kimliğiyle döndürür.

- `dimension`: 0 normal dünya, -1 Nether, 1 End
- `dimensionId`: panelde oluşturulan Mappet boyutunun kimliği. Boyut yüklü değilse yüklenir; yoksa, kapalıysa ya da yüklenemezse `null` döner.

## Örnek

```javascript
function main(c)
{
    var nether = c.getServer().getWorld(-1);
    var ruya = c.getServer().getWorld("ruya"); // yeni sürüm

    print("Nether'da saat: " + nether.getTime());
    if (ruya) print("Rüya boyutunda saat: " + ruya.getTime());
}
```

Ayrıca bak: [IScriptWorld](../IScriptWorld/index.md)

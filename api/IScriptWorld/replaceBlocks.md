# IScriptWorld.replaceBlocks

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, Vector3d pos1, Vector3d pos2)
void replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, INBTCompound tileData, Vector3d pos1, Vector3d pos2)
void replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, Vector3d pos1, Vector3d pos2, boolean force)  // yeni sürüm
void replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, INBTCompound tileData, Vector3d pos1, Vector3d pos2, boolean force)  // yeni sürüm
```

İki köşe arasında yalnızca belirli bir bloğu başkasıyla değiştirir.

- `blockToBeReplaced`, `newBlock`: eski ve yeni blok durumu
- `tileData`: yeni bloğun tile entity verisi (isteğe bağlı)
- `pos1`, `pos2`: `mappet.vector3(...)` ile köşeler
- `force`: hacim sınırını atla (yeni sürüm)

## Örnek

```javascript
function main(c)
{
    var tas = mappet.createBlockState("minecraft:stone", 0);
    var cim = mappet.createBlockState("minecraft:grass", 0);

    c.getWorld().replaceBlocks(tas, cim, mappet.vector3(0, 60, 0), mappet.vector3(20, 70, 20));
}
```

Ayrıca bak: [Yeni sürüm: toplu blok işlemleri](../../yenilikler/script/toplu-blok-2.md) · [IScriptBlockState](../IScriptBlockState/index.md) · [INBTCompound](../INBTCompound/index.md)

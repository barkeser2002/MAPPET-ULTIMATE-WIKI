# IScriptWorld.fillTileEntities

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void fillTileEntities(int x1, int y1, int z1, int x2, int y2, int z2, IScriptBlockState blockState, INBTCompound tileData)
void fillTileEntities(int x1, int y1, int z1, int x2, int y2, int z2, IScriptBlockState blockState, INBTCompound tileData, boolean force)  // yeni sürüm
```

İki köşe arasındaki her noktaya aynı bloğu ve tile entity verisini koyar. `force` hacim sınırını atlar (yeni sürüm).

## Örnek

```javascript
function main(c)
{
    var model = mappet.createBlockState("blockbuster:model", 0);
    var veri = mappet.createCompound('{id:"minecraft:blockbuster_model_tile_entity",Morph:{Name:"blockbuster.fred"}}');

    c.getWorld().fillTileEntities(0, 60, 0, 4, 60, 0, model, veri);
}
```

Ayrıca bak: [Yeni sürüm: toplu blok işlemleri](../../yenilikler/script/toplu-blok-2.md) · [IScriptBlockState](../IScriptBlockState/index.md) · [INBTCompound](../INBTCompound/index.md)

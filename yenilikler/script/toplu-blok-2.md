# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](toplu-blok.md) · [sonraki](toplu-blok-3.md)

```js
function main(c) {
    var coarse_dirt = mappet.createBlockState("minecraft:dirt", 1);
    c.getWorld().fill(coarse_dirt, -3, 100, -3, 3, 100, 3);

    // 201 x 256 x 201 = 10.342.656 blok: varsayılan sınırın (1.000.000) üstünde,
    // bu yüzden force = true
    var air = mappet.createBlockState("minecraft:air", 0);
    c.getWorld().fill(air, -100, 0, -100, 100, 255, 100, true);
}
```

### `fillTileEntities(int x1, int y1, int z1, int x2, int y2, int z2, IScriptBlockState blockState, INBTCompound tileData)` — `IScriptWorld`

Kutudaki her konuma `blockState` ve `tileData` ile tile entity yazar. Hacim kontrolü `force = false`. Dönüş: yok.

### `fillTileEntities(int x1, int y1, int z1, int x2, int y2, int z2, IScriptBlockState blockState, INBTCompound tileData, boolean force)` — `IScriptWorld`

Aynı. `force = true` kontrolü atlar. Dönüş: yok.

```js
function main(c) {
    var model = mappet.createBlockState("blockbuster:model", 0);
    var tag = mappet.createCompound('{Morph:{Settings:{Hands:1b},Name:"blockbuster.fred"},id:"minecraft:blockbuster_model_tile_entity"}');

    c.getWorld().fillTileEntities(530, 152, 546, 530, 152, 546, model, tag);
}
```

### `replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, Vector3d pos1, Vector3d pos2)` — `IScriptWorld`

Kutudaki, `blockToBeReplaced` ile aynı (`isSame`) blokları `newBlock` ile değiştirir. Diğer bloklara dokunmaz. Hacim kontrolü `force = false`. Dönüş: yok.

### `replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, Vector3d pos1, Vector3d pos2, boolean force)` — `IScriptWorld`

Aynı. `force = true` kontrolü atlar. Dönüş: yok.

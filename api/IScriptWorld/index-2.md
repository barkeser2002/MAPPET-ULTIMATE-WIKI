# IScriptWorld

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](index.md) · [sonraki](index-3.md)

## Tile entity ve sandık

- [`hasTileEntity`](hasTileEntity.md): Noktada tile entity (sandık, tabela, model bloğu, Mappet bölge bloğu) var mı, söyler
- [`getTileEntity`](getTileEntity.md): Noktadaki tile entity'yi döndürür; yoksa `null`
- [`setTileEntity`](setTileEntity.md): Bloğu ve tile entity verisini birlikte koyar
- [`fillTileEntities`](fillTileEntities.md): İki köşe arasındaki her noktaya aynı bloğu ve tile entity verisini koyar
- [`hasInventory`](hasInventory.md): Noktada sandık, fırın, huni gibi envanterli bir blok var mı, söyler
- [`getInventory`](getInventory.md): Noktadaki bloğun envanterini döndürür; envanterli blok yoksa `null`
- [`getBlockStackWithTile`](getBlockStackWithTile.md): Noktadaki bloğu, içindeki veriyle birlikte eşya yığını olarak döndürür (Ctrl + orta tık gibi)

## Varlık bulma ve doğurma

- [`getEntities`](getEntities.md): Alandaki varlıkları liste olarak döndürür
- [`spawnEntity`](spawnEntity.md): Kimliği verilen varlığı doğurur ve döndürür; alan yüklü değilse ya da kimlik yanlışsa `null`
- [`spawnNpc`](spawnNpc.md): Mappet NPC'si doğurur ve IScriptNpc olarak döndürür
- [`dropItemStack`](dropItemStack.md): Verilen noktaya eşya düşürür ve düşen varlığı döndürür; yığın boşsa `null`
- [`summonFallingBlock`](summonFallingBlock.md): Verilen noktada düşen blok varlığı oluşturur ve döndürür
- [`setFallingBlock`](setFallingBlock.md): Var olan bloğu düşen bloğa çevirir ve varlığı döndürür; nokta boşsa `null`

## Işın izleme

- [`rayTrace`](rayTrace.md): İki nokta arasında ışın gönderir ve ilk çarpılanı döndürür
- [`rayTraceBlock`](rayTraceBlock.md): `rayTrace` gibidir ama varlıkları yok sayar

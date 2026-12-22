# IScriptBlockState

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Blok durumu: blok kimliği ve meta değeri. Dünyaya koymak ya da karşılaştırmak için kullanılır.

- Nasıl alınır: `world.getBlock(x, y, z)`, `mappet.createBlockState("minecraft:stone", 0)`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptBlockState.txt](../../ai/api/IScriptBlockState.txt)

## Bilgi

- [`getBlockId`](getBlockId.md): Blok kimliğini döndürür: `minecraft:stone` gibi
- [`getMeta`](getMeta.md): Meta değerini döndürür (0-15): yün rengi, taş türü, yön gibi alt bilgiler
- [`isAir`](isAir.md): Blok hava mı, söyler
- [`isOpaque`](isOpaque.md): Blok tam boyutlu ve saydam olmayan bir küp mü, söyler
- [`hasCollision`](hasCollision.md): Bloğun çarpışma kutusu var mı, yani içinden geçilemez mi, söyler

## Karşılaştırma

- [`isSame`](isSame.md): Kimlik ve meta aynı mı, söyler
- [`isSameBlock`](isSameBlock.md): Yalnızca blok türünü karşılaştırır; meta farkını yok sayar

## Ham nesne

- [`getMinecraftBlockState`](getMinecraftBlockState.md): Ham Minecraft blok durumu nesnesini döndürür

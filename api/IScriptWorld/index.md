# IScriptWorld

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](index-2.md)

Dünya: blok okuma ve koyma, varlık doğurma ve arama, parçacık, ses, patlama, zaman ve hava.

- Nasıl alınır: `c.getWorld()`, `varlik.getWorld()`, `c.getServer().getWorld(0)`
- Ayrıca bak: [Bloklar ve dünya](../../rehberler/bloklar/index.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptWorld.txt](../../ai/api/IScriptWorld.txt)

Yöntem grupları: [Blok](index.md) · [Toplu blok işlemleri](index.md) · [Tile entity ve sandık](index-2.md) · [Varlık bulma ve doğurma](index-2.md) · [Işın izleme](index-2.md) · [Efekt](index-3.md) · [Oyun sesleri](index-3.md) · [Zaman, hava ve kurallar](index-3.md) · [Yeni sürüm: ses dosyası çalma](index-4.md)

## Blok

- [`getBlock`](getBlock.md): Verilen noktadaki blok durumunu döndürür
- [`setBlock`](setBlock.md): Verilen noktaya blok koyar
- [`removeBlock`](removeBlock.md): Bloğu havaya çevirir
- [`testForBlock`](testForBlock.md): Noktadaki blok verilen kimlik ve meta ile aynı mı, söyler
- [`isActive`](isActive.md): Noktadaki düğme, kol ya da basınç plakası etkin mi, söyler

## Toplu blok işlemleri

- [`fill`](fill.md): İki köşe arasını tek blokla doldurur (köşeler dahil)
- [`replaceBlocks`](replaceBlocks.md): İki köşe arasında yalnızca belirli bir bloğu başkasıyla değiştirir
- [`clone`](clone.md): Bloğu ya da iki köşe arasındaki alanı kopyalar; tile entity verisi de taşınır, hava blokları atlanır
- [`createSchematic`](createSchematic.md): Boş bir blok kopyası nesnesi döndürür

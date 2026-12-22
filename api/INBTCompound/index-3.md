# INBTCompound

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](index-2.md)

## İç içe veri

- [`getCompound`](getCompound.md): Anahtardaki iç bileşiği döndürür; yoksa boş bileşik gelir
- [`setCompound`](setCompound.md): Anahtara iç bileşik koyar
- [`addCompound`](addCompound.md): Anahtara boş bir iç bileşik ekler; aynı anahtarda veri varsa silinir
- [`getList`](getList.md): Anahtardaki listeyi döndürür; yoksa boş liste gelir
- [`setList`](setList.md): Anahtara liste koyar
- [`setNBT`](setNBT.md): Anahtara NBT metninden çözülen veriyi koyar

## Karşılaştırma ve dönüştürme

- [`equals`](equals.md): İki bileşik aynı mı, söyler; anahtar sırası önemsizdir
- [`dumpJSON`](dumpJSON.md): Veriyi JSON metnine çevirir; `JSON.parse` ile JavaScript nesnesi elde edilir
- [`getNBTTagCompound`](getNBTTagCompound.md): Ham Minecraft NBT nesnesini döndürür; oyunun kendi yöntemlerine NBT verirken gerekir

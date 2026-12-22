# INBT

[← Mappet API](../index.md) · [← Master](../../wiki.md)

NBT verisinin ortak yöntemleri. Bileşik ([INBTCompound](../INBTCompound/index.md)) ve liste ([INBTList](../INBTList/index.md)) bunların hepsini taşır.

- Nasıl alınır: `mappet.createCompound(...)`, `mappet.createList(...)`
- Alt sınıflar: [INBTCompound](../INBTCompound/index.md), [INBTList](../INBTList/index.md)
- Özgün İngilizce Javadoc: [ai/api/INBT.txt](../../ai/api/INBT.txt)

## Ortak yöntemler

- [`isCompound`](isCompound.md): Veri bir bileşik (`{...}`) mi, söyler
- [`isList`](isList.md): Veri bir liste (`[...]`) mi, söyler
- [`stringify`](stringify.md): Veriyi NBT metnine çevirir
- [`isEmpty`](isEmpty.md): Hiç öğe yok mu, söyler
- [`size`](size.md): Öğe sayısını döndürür: bileşikte anahtar, listede öğe sayısı
- [`copy`](copy.md): Bağımsız kopya döndürür; kopyadaki değişiklik aslını etkilemez
- [`combine`](combine.md): Verilen NBT'yi bunun üstüne ekler
- [`isSame`](isSame.md): İki NBT verisi aynı mı, söyler

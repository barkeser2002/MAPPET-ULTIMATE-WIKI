# IScriptFactory

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](index-2.md)

Her scriptte hazır duran `mappet` nesnesi. Eşya, blok durumu, NBT, morph, arayüz ve vektör üretir; scriptler arası geçici veri tutar.

- Nasıl alınır: Global `mappet` değişkeni; oluşturmak gerekmez.
- Ayrıca bak: [Rehber: temeller](../../rehberler/temeller/index.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptFactory.txt](../../ai/api/IScriptFactory.txt)

Yöntem grupları: [Eşya ve blok](index.md) · [NBT ve morph](index.md) · [Arayüz](index-2.md) · [Ad ile oyun nesneleri](index-2.md) · [Paylaşılan veri](index-2.md) · [Sayı ve metin](index-2.md) · [Vektör, matris ve kutu](index-3.md) · [Yeni sürüm: event ve fonksiyon kurucuları](index-3.md) · [Yeni sürüm: ses hazırlama](index-3.md) · [Yeni sürüm: dokular](index-4.md)

## Eşya ve blok

- [`createItem`](createItem.md): Eşya kimliğinden ya da NBT'den eşya yığını oluşturur
- [`createItemNBT`](createItemNBT.md): NBT metninden eşya yığını oluşturur
- [`createBlockItem`](createBlockItem.md): Blok kimliğinden eşya yığını oluşturur
- [`createBlockState`](createBlockState.md): Dünyaya koymak ya da karşılaştırmak için blok durumu oluşturur

## NBT ve morph

- [`createCompound`](createCompound.md): Boş ya da verilen metinden bir NBT bileşiği oluşturur
- [`createCompoundFromJS`](createCompoundFromJS.md): JavaScript nesnesini NBT bileşiğine çevirir
- [`createList`](createList.md): Boş ya da verilen metinden bir NBT listesi oluşturur
- [`createListFromJS`](createListFromJS.md): JavaScript dizisini NBT listesine çevirir
- [`toNBT`](toNBT.md): Morph'u ya da oyunun NBT nesnesini `INBTCompound` yapar
- [`createMorph`](createMorph.md): NBT'den ya da NBT metninden morph oluşturur

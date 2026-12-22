# IScriptItemStack

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

Eşya yığını: tür, adet, meta, ad, açıklama ve NBT. Boş yuva da `null` değil, boş yığındır.

- Nasıl alınır: `mappet.createItem(...)`, `varlik.getMainItem()`, `envanter.getStack(i)`
- Ayrıca bak: [Eşya oluşturma](../../rehberler/envanter/esya-olusturma.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptItemStack.txt](../../ai/api/IScriptItemStack.txt)

Yöntem grupları: [Temel bilgi](index.md) · [Ad ve açıklama](index-2.md) · [NBT](index-2.md) · [Büyü, onarım ve dayanıklılık](index-2.md) · [Macera kipi izinleri](index-3.md) · [Ham nesne](index-3.md)

## Temel bilgi

- [`isEmpty`](isEmpty.md): Yığın boş mu, söyler
- [`getItem`](getItem.md): Eşya türünü döndürür; kimlik için `getItem().getId()`
- [`getCount`](getCount.md): Yığındaki adedi döndürür
- [`setCount`](setCount.md): Adedi ayarlar; 0 yığını boşaltır
- [`add`](add.md): Adedi artırır; eksi sayı azaltır. 0'a inerse yığın boşalır
- [`getMaxCount`](getMaxCount.md): Bir yuvaya sığan en büyük adedi döndürür (çoğu eşyada 64, silahta 1)
- [`getMeta`](getMeta.md): Meta değerini döndürür: alt tür (yün rengi) ya da aletlerde alınan hasar
- [`setMeta`](setMeta.md): Meta değerini ayarlar
- [`copy`](copy.md): Yığının bağımsız kopyasını döndürür
- [`equals`](equals.md): İki yığın aynı mı, söyler: tür, meta ve NBT karşılaştırılır, adet karşılaştırılmaz

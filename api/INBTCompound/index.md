# INBTCompound

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

NBT bileşiği: anahtar ve değer çiftleri (`{ad:"Kule",kat:3}`). Eşya, varlık, morph ve tile entity verisi bu yapıdadır.

- Nasıl alınır: `mappet.createCompound(...)`, `yigin.getData()`, `varlik.getFullData()`, `ctx.getData()`
- Üst sınıf: [INBT](../INBT/index.md); oradaki yöntemler burada da çağrılır
- Özgün İngilizce Javadoc: [ai/api/INBTCompound.txt](../../ai/api/INBTCompound.txt)

Yöntem grupları: [Anahtarlar](index.md) · [Sayı, metin ve doğru/yanlış](index-2.md) · [İç içe veri](index-3.md) · [Karşılaştırma ve dönüştürme](index-3.md)

## Anahtarlar

- [`has`](has.md): Bu anahtar var mı, söyler
- [`keys`](keys.md): Bütün anahtarları Java `Set` olarak döndürür
- [`get`](get.md): Değeri kendi türünde döndürür: sayı, metin, `INBTCompound`, `INBTList` ya da yoksa `null`
- [`remove`](remove.md): Anahtarı ve değerini siler

# Hata avı H3: Sunucuyu donduran bekleme

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bekleyen-while.md)

## Ders

- Mappet'te "bekle" yoktur; "şu kadar tick sonra şunu çalıştır" vardır. Beklemek isteyen kod, kalan işini bir fonksiyona koyar ve onu zamanlar.
- Kendini zamanlayan fonksiyonda `20` değil `19` yazılır, çünkü içeriden verilen süreye bir tick eklenir ([döngüde bir eksik yaz](../../kopya-kagidi/zamanlama-2.md)).
- Script en çok birkaç milisaniye sürmelidir. Uzun iş (binlerce blok, büyük tarama) tick'lere bölünür, bkz. [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md).
- Aynı hatanın gizli hali: çıkış koşulu hiç gerçekleşmeyen `while`. Sunucu donar ve yeniden başlatmak gerekir. Döngülere üst sınır koy.
- Adım adım çözüm: [B5](../baslangic/geri-sayim.md).

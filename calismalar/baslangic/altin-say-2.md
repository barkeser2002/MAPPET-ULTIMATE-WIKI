# Çalışma B14: Cüzdan: envanterdeki altını say

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](altin-say.md)

## Neden böyle

- `(sonuc.adet[id] || 0) + n`: bu kimlik ilk kez görülüyorsa kayıt yoktur, 0'dan başlanır. Aynı eşya birkaç yuvaya dağılmış olabilir, bu yüzden üstüne eklenir.
- `for (var id in nesne)` bir nesnenin anahtarlarını gezer. Diziler için değil, böyle tablolar için kullanılır.
- `hasOwnProperty` "bu anahtar tabloda gerçekten yazılı mı" diye sorar. Değeri 0 olan bir kayıt olsaydı `if (!DEGER[id])` onu da elerdi.
- Hesap ile gösterme ayrı: `cuzdan` hiçbir şey yazmaz, yalnızca sonuç döndürür. Aynı fonksiyon yarın bir markette de kullanılabilir.

## Kendini sına

1. Ender sandığındaki altını da say (`p.getEnderChest()`, 27 yuva). `cuzdan` fonksiyonunu kopyalamadan yapabilir misin?
2. Değeri 9'un katlarına çevirip yaz: "3 blok, 2 külçe, 4 parça".
3. Elmas ve zümrüt ekle. Kaç satır değişti?

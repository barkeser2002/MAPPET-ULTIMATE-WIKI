# Çalışma B5: Geri sayım: 3, 2, 1, başla

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](geri-sayim.md)

## Neden böyle

- `say` üç şey taşır: olay nesnesi, oyuncunun adı ve kalan sayı. Durum fonksiyonun argümanlarında yaşar; state'e ya da üst seviye değişkene yazmaya gerek yok.
- İçteki isimsiz fonksiyon `ad` ve `kalan` değişkenlerini dışarıdan görür (kapanış). Zamanlanan çağrıya yeni olay nesnesi `ctx` gelir; bir sonraki adım onu kullanır.
- Bitiş koşulları fonksiyonun başında: oyuncu yoksa çık, sayı bittiyse son işi yap ve çık. Yeniden zamanlama en sonda.
- Bir saniye 20 tick'tir ama `19` yazıyoruz: zamanlanmış bir fonksiyonun içinden verilen süreye Mappet bir tick ekler. `20` yazsaydık her sayı 21 tick sürerdi, bkz. [döngüde bir eksik yaz](../../kopya-kagidi/zamanlama-2.md).
- `sendTitleDurations(0, 15, 5)` başlığın belirme, kalma ve sönme sürelerini tick olarak ayarlar. Ayarlamazsan başlık yavaşça belirir ve son yazı ekranda birkaç saniye asılı kalır.

## Kendini sına

1. Sayımı 5'ten başlat ve son 3 sayıyı kırmızı yaz.
2. Sayım bittiğinde oyuncuya 5 saniyelik hız etkisi ver.
3. Aynı oyuncu sayım bitmeden scripti yeniden çalıştırırsa ne olur? Dene, sonra [aç/kapa ve jeton](../../rehberler/zamanlama/ac-kapa.md) tarifindeki jetonla ikinci sayımın birinciyi iptal etmesini sağla.
4. Sayımı yakındaki herkese göster: adı tek oyuncu yerine bir ad dizisi olarak taşı.

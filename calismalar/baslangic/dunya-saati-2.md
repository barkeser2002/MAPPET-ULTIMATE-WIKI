# Çalışma B11: Dünya saati ve hava durumu

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dunya-saati.md)

## Neden böyle

- Hesap önce tek birime (dakikaya) çevriliyor, sonra saat ve dakikaya bölünüyor. Saati ve dakikayı ayrı ayrı hesaplamak 06:00 kaymasını iki yerde düşünmeyi gerektirirdi.
- `% 24` gece yarısından sonrasını düzeltir: 25. saat 01 olur.
- `bolum` sırayla soruyor ve hiçbiri tutmazsa "gece" diyor. Gece, gün değişimini ortasında barındıran tek bölümdür (21'den 5'e); onu sona bırakmak `saat >= 21 || saat < 5` yazmaktan kurtarır.
- `ikiHane` sayı alıp yazı döndürür. `String(n)` olmasa bazen sayı, bazen yazı dönerdi ve toplama hatalarına yol açardı.

## Kendini sına

1. Güneşin batmasına kaç gerçek dakika kaldığını yaz. Güneş 12000. tick'te batmaya başlar; 20 tick bir saniyedir.
2. Yalnızca gece çalışan bir güç yaz: gündüz "Güneş varken olmaz" desin.
3. Saati değiştiren ikinci bir fonksiyon ekle: `sabahYap(c)` içinde `setTime(1000)`. Kim çalıştırabilmeli? [Yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md).

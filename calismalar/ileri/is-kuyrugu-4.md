# Çalışma İ7: Büyük işi tick'lere bölme

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](is-kuyrugu-3.md)

## Bütçe nasıl seçilir

Bir tick 50 milisaniyedir ve bütün sunucu bu süreyi paylaşır. İşine 5 ile 10 milisaniye ayır. 800 yalnızca başlangıç değeridir: `parcaYap` öncesinde ve sonrasında `Date.now()` alıp farkı yaz, sonra sayıyı ona göre değiştir.

## Kendini sına

1. Sabit sayı yerine süreye bak: döngü 8 milisaniyeyi geçince dursun. `Date.now()` her blokta mı, her 50 blokta bir mi çağrılmalı?
2. İkinci iş reddedilmek yerine sıraya girsin. Sırayı nerede tutarsın?
3. Değişen blokları sakla ve `geri` fonksiyonuyla aynı hızda geri al.

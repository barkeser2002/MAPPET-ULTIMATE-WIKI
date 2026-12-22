# İlk adım A1: Paneli aç, ilk scripti çalıştır

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](panel-ve-ilk-calistirma.md)

## Olmadıysa

| Gördüğün | Neden | Ne yapmalı |
| --- | --- | --- |
| Hiçbir şey olmuyor, hata da yok | Komuttaki ad yanlış: Mappet olmayan script için uyarı vermez. | Listedeki adla komuttaki adı karşılaştır. |
| `is either missing or has no main function` | Script bulundu ama içinde `main` fonksiyonu yok. | `function main(c)` satırını denetle. |
| Kırmızı bir hata ve satır numarası | Yazım hatası var. | O satırı örnekle harf harf karşılaştır; [A3](hatayi-oku.md) bunu öğretir. |
| Hiçbir şey olmuyor | Script başka bir dünyada ya da kaydedilmemiş. | Scripti panelden aç, yeniden çalıştır. |
| "Bu komutu kullanma yetkin yok" | Yetkili değilsin. | Kendi dünyanda dene ya da yetki iste. |

## Kendini sına

1. `Merhaba!` yerine kendi cümleni yaz ve yeniden çalıştır.
2. `ikinci` adında yeni bir script ekle; o da başka bir cümle söylesin. İkisini de sohbetten çalıştır.
3. Script dosyası bilgisayarında nerede duruyor? Tek oyunculu dünyada script listesine sağ tıkla ve klasörü açan seçeneği kullan. Yer: dünya klasöründe `mappet/scripts/`.

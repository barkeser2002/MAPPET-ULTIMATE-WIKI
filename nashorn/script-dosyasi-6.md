# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 6/6 · [önceki](script-dosyasi-5.md)

## Sınırlar ve dikkat edilecekler

- Genel kütüphane olmayan bir kütüphane her script başlatıldığında birleştirilir; çok büyük kütüphaneler her script başlangıcını yavaşlatır.
- `unique = false` scriptte her çağrı yeni motor kurar. Sık çağrılan yerlerde bu pahalıdır; yalnız gerektiğinde kullanılmalıdır.
- Genel kütüphane değiştirilince bütün scriptler yeniden yüklenir.
- Satır içi scriptte kütüphane ve `require()` yoktur. Ortak kod gerekiyorsa dosya script kullanılmalıdır.
- Çalıştır düğmesi scripti önce kaydeder; panelde kaydedilmemiş değişiklik varsa Ctrl + S ile kaydetmek en güvenli yoldur.

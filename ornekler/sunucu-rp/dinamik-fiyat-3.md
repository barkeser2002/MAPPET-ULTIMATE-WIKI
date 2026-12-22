# Örnek: Dinamik fiyatlı hal

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](dinamik-fiyat-2.md)

## Ayarlar

- `taban`: ürünün satış yokken geçerli fiyatı.
- `esneklik`: büyüdükçe fiyat daha yavaş düşer. Bu kadar adet satılınca fiyat, taban ile en düşük değer arasındaki yolun yaklaşık üçte ikisini iner.
- `EN_DUSUK`: fiyatın inebileceği en düşük oran. 0.3 tabanın yüzde 30'udur.
- `YARI_OMUR_MS`: satılan miktarın etkisinin yarıya inme süresi.

Aynı ürünü [market](market-menusu.md) daha ucuza satıyorsa oyuncular marketten alıp hale satar. İki tablodaki fiyatları birlikte ayarla.

## Nasıl çalışır

- Fiyatı toparlayan bir döngü yoktur. `stok`, son satıştan beri geçen süreye göre kalan miktarı okunduğu anda hesaplar. Sunucu kapalıyken de zaman işler.
- Stok sunucu state'indedir (`rp_hal.` ve `rp_hal_an.` ile başlayan anahtarlar), bütün oyuncular aynı fiyatı görür.
- Bir satışın tamamı satış öncesi fiyattan ödenir, düşüş sonraki satışı etkiler.

## Geliştirme fikirleri

- Satışı yalnız `rp_meslek` değeri `ciftci` olanlara aç.
- Her gün rastgele bir ürünü "günün ürünü" yap ve tabanını artır.

## İlgili sayfalar

- [Market menüsü](market-menusu.md)
- [Meslek kazancı](meslek-kazanci.md)
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.

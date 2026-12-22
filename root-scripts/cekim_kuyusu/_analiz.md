# cekim_kuyusu.js — analiz

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Her 4 tick'te bir yarıçaptaki varlıklara merkeze doğru sabit bir hız verilir; uzaklık çekim hızını değiştirmez. Mesaj yalnızca çekilen oyunculara ve kullanana gider. 20 saniye dolunca ya da tekrar kullanılınca kapanır, ardından 15 saniye beklenir.

## Giriş noktaları
- [main()](main.md): kuyuyu açar ya da kapatır.
- [tick()](tick.md): çekim döngüsü.

## Ayarlar
- `DURATION_SECONDS` (`20`): Otomatik kapanma süresi
- `COOLDOWN_SECONDS` (`15`): Kapandıktan sonraki bekleme süresi
- `RADIUS` (`20.0`): Çekim yarıçapı (blok)
- `PULL_INTERVAL` (`4`): Kaç tick'te bir çekim (4 = 0.2 sn)
- `PULL_SPEED` (`0.35`): Çekim hızı (blok/tick)
- `CRUSH_RADIUS` (`1.6`): Bu mesafeden yakın olanlar ezilir
- `CRUSH_DAMAGE` (`1.0`): Her çekim tick'inde verilen ezilme hasarı
- `MAX_TARGET_DISTANCE` (`32.0`): Bakılan nokta maks. mesafe
- `SHOW_ACTIONBAR` (`true`): Action bar'da geri sayım gösterilsin mi?

## Dikkat
- `main` fonksiyonu eşyanın üç sağ tık tetikleyicisine (hava, blok, varlık) bağlanmalıdır. Scriptin paneldeki adı serbesttir.

## İlgili rehberler
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)

# darbeemilimi.js — analiz

[← darbeemilimi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Script hasar tetikleyicisinden çağrılırsa `damage` değerini okuyup bir kısmını biriktirir. Hasar değeri olmadan çağrılırsa 10 blok içinde bakılan hedefe bütün enerjiyi hasar olarak verir. Biriken enerji zamanla azalır.

## Giriş noktaları
- [main()](main.md): hasar değeri varsa biriktirir, yoksa serbest bırakır.
- [biriktir()](biriktir.md): yalnızca biriktirme.
- [serbest()](serbest.md): yalnızca boşaltma.

## Ayarlar
- `ESIK` (`4`): Bu hasar ve üstü "ağır" sayılır
- `ORAN` (`0.6`): Hasarın yüzde kaçı birikir
- `MAKS_ENERJI` (`60`): En yüksek enerji
- `HAZIR_SEVIYE` (`20`): "Hazır" mesajı seviyesi
- `MIN_ENERJI` (`10`): Boşaltmak için gereken en az enerji
- `CARPAN` (`1.0`): Enerji x çarpan = hasar
- `SIZMA_SURE` (`60000`): Her 60 sn'de bir enerji sızar
- `SIZMA_ORAN` (`0.1`): Her sızmada %10 azalır

## Dikkat
- Aynı script hem hasar tetikleyicisine hem de bir tuşa bağlanmalıdır.

## İlgili rehberler
- [Tetikleyiciler ve gönderdikleri değerler](../../rehberler/temeller/tetikleyiciler.md)
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [Bakış konisi: açıyla hedef seçme](../../rehberler/hedefleme/bakis-konisi.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Hasarı yakalama ve engelleme](../../rehberler/hasar/hasari-yakalama.md)
- [Darbe biriktirme: alınan hasarı güce çevirme](../../rehberler/hasar/darbe-biriktirme.md)

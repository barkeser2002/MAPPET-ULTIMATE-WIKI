# YeniTanriGazabi.js — analiz

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kalkan açılınca hasarı %80 azaltan direnç etkisi verilir ve can değeri izlenir. Can düşerse eksilen miktar geri yüklenir; hasarın yaklaşık karşılığı (6, 12, 24, 48 ya da 96) anlık hasar etkisiyle 10 blok içindeki en yakın varlığa uygulanır. Gerçek vuran belirlenmez.

## Giriş noktaları
- [main()](main.md): kalkanı açar.
- [kapat()](kapat.md): kalkanı hemen kapatır.
- [izle()](izle.md): canı izleyen döngü.

## Ayarlar
- `SURE` (`160`): kalkan suresi (tick, 160 = 8 saniye)
- `SALDIRI_MENZIL` (`10`): vuranin aranacagi mesafe (blok)
- `CARPAN` (`1`): geri donen hasar = vurulan hasar x carpan
- `DIRENC` (`3`): direnc seviyesi (3 = hasarin %80'ini keser)
- `KALAN_ORAN` (`0.2`): DIRENC 3 iken kalan hasar orani
- `GORUNUM_ARALIK` (`2`): gorsellerin kac tickte bir cizilecegi
- `DEBUG` (`1`): 1 = hasar algilaninca sohbete yazar, 0 = kapali

## Dikkat
- Yalnızca `IZINLI_OYUNCU` kullanabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Hasarı yakalama ve engelleme](../../rehberler/hasar/hasari-yakalama.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)

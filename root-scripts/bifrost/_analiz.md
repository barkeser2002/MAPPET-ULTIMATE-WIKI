# bifrost.js — analiz

[← bifrost.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Sütun renkli toz parçacıklarıyla, her tick'te açısı kaydırılan halkalar halinde çizilir. Zemindeki kırılma yalnızca görüntüdür, blok değişmez.

## Giriş noktaları
- [main()](main.md): efekti başlatır.
- [loopBifrost()](loopBifrost.md): çizim döngüsü; süre dolunca kendiliğinden biter.

## Ayarlar
- `SURE_TICK` (`70`): 3.5 saniye = 70 tick (20 tick = 1 saniye)

## Dikkat
- Yalnızca görseldir; ışınlama yapmaz. Işınlanma scriptinizin başına ekleyebilirsiniz.

## İlgili rehberler
- [Gecikmeli çalıştırma: scheduleScript](../../rehberler/zamanlama/gecikmeli-calistirma.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Gökkuşağı ve renk geçişi](../../rehberler/efektler/gokkusagi-renk.md)
- [Ses çalma](../../rehberler/efektler/ses-calma.md)

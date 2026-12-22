# IstanbulBeyefendisi.js — analiz

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Skin ve morph ayarları korunur, yalnızca poz değişir. Beklerken eller arkada durur, arada cep saatine bakar ya da şapkasıyla selam verir; koşarken bir eliyle şapkasını tutar.

## Giriş noktaları
- [main()](main.md): paketi açar ya da kapatır.
- [animTest()](animTest.md): pozları tek tek denemek içindir.

## Ayarlar
- `ADIM_TICK` (`1`): Animasyon guncelleme sikligi (tick). Sunucu yavaslarsa 2 yap
- `GECIS_TICK` (`10`): Bir animasyondan digerine yumusak gecis suresi (tick)
- `TABAN_IDLE` (`false`): true: beklerken karakterin KENDI kol pozu korunur
- `SLAM_ESIK` (`0.40`): Yere bu hizla inerse = beyefendi selami
- `SLAM_TICK` (`46`): Selam animasyonunun suresi (2.3 sn)
- `EFEKT` (`true`): Parcacik efektleri (ince altin parilti, hafif bulut)
- `SES` (`true`): Sesler

## Dikkat
- Pozlar Blockbuster insan morph'unun uzuv adlarına göre yazılmıştır; farklı iskeletli modellerde uzuv adları değiştirilmelidir.

## İlgili rehberler
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)

# SystemPurge.js — analiz

[← SystemPurge.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Önce kısa bir şarj aşaması oynar. Sonra çevredekilerin iksir etkileri kaldırılır, yerde kalan alan etkisi bulutları silinir ve patlama yapılır.

## Giriş noktaları
- [main()](main.md): saldırıyı başlatır; sürerken yeniden başlamaz.

## Dikkat
- Yalnızca `SELF` değişkenindeki oyuncu kullanabilir.
- Alandaki bazı varlıkları `kill` komutuyla temizler; seçiciyi kullanmadan önce okuyun.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)

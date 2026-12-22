# kanyamur.js — analiz

[← kanyamur.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hava yağmura çevrilir, her saniye rastgele noktalarda kırmızı toz çıkar ve iki saniyede bir menzildeki oyunculara hasar etkisi uygulanır.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- `MUAFIYET_ISMI` değerindeki oyuncu hasar almaz.
- Parçacık komutu `@p`, hasar komutu 35 blok menzilli `@a` seçicisini kullanır; konsoldan çalıştırılırsa merkez beklediğiniz oyuncu olmayabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)

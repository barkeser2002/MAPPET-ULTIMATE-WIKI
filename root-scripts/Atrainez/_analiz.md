# Atrainez.js — analiz

[← Atrainez.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncu baktığı yöne `setMotion` ile fırlatılır. Hasar yol boyunca değil, atılma anında bir kez hesaplanır: o sırada 3 blok içinde olan oyuncular 1000 hasar alır. 30 blok içindekiler sohbet duyurusunu görür; ekran altı yazısı yalnızca kullanana gösterilir.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Bekleme süresi yoktur; tetikleyici her çağrıldığında atılma yeniden başlar ve yakındakiler yeniden 1000 hasar alır.
- Kodda karşılaştırılan ad (`oyuncuadi`) hasardan muaf tutulan kişidir; kullanan ayrıca korunmaz. Buraya kendi adınızı küçük harfle yazın; koşulu silerseniz siz de 1000 hasar alırsınız.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)

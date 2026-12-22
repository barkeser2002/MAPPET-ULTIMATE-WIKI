# Atrainez.js — analiz

[← Atrainez.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncu baktığı yöne `setMotion` ile fırlatılır. Yolun üstünde kalan, 3 blok içindeki diğer oyuncular ezilir; 30 blok içindekiler başlık ve sohbet duyurusu görür.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Bekleme süresi yoktur; tetikleyici sık çağrılırsa hareket üst üste biner.
- Bir oyuncu adı kodda ayrı tutulur (`getName()` karşılaştırması). Kendi sunucunuzda bu adı değiştirin ya da koşulu silin.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)

# amasyalilokasyon.js — analiz

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Girilen sayı kadar blok her yöne taranır (10 girilirse 21x21x21). Yapıştırma, kopyalarken durulan noktaya göre yapılır. Kopya dosyaya da yazılır, sunucu yeniden başlasa da kalır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tarama()](tarama.md): bölgeyi parça parça tarayan döngü.

## Ayarlar
- `MAX_RADIUS` (`50`): Girilebilecek en buyuk blok sayisi
- `PLACE_AIR` (`true`): true: yapistirirken hedefteki bloklarin ustune hava da yazilir (birebir kopya)
- `BUDGET` (`20000`): Sandik taramasinda tick basina taranan blok (sunucuyu dondurmamak icin)
- `DIR` (`"mappet_bolge"`): Pano dosyalarinin klasoru (oyun/sunucu klasorunde)

## Dikkat
- Sandık içerikleri ve bölge bilgisi `java.nio` ile dosyaya yazılır. Sunucunuzda Java sınıfları kapalıysa bunlar yalnızca bellekte kalır; sunucu yeniden başlayınca blok şeması dosyada dursa bile kopya yapıştırılamaz.
- Büyük bölgeler çok blok değiştirir; küçük sayılarla başlayın.

## İlgili rehberler
- [Dosyaya yazma ve şematik](../../rehberler/veri-saklama/dosya-ve-sematik.md)
- [Java.type: Java sınıfı kullanma](../../rehberler/java/java-type.md)

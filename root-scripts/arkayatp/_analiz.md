# arkayatp.js — analiz

[← arkayatp.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedefin baktığı yönün tersi hesaplanır, oyuncu oraya taşınır ve bakışı hedefe çevrilir. Hedef yoksa hiçbir şey olmaz; sohbete yazı yazılmaz.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `MESAFE` (`1.5`): hedefin arkasında kaç blok uzakta duracaksın
- `TARAMA` (`30`): bakılan oyuncu en fazla kaç blok uzakta olabilir (bu mesafeden uzaksa script çalışmaz)
- `YUKSEKLIK_FARKI` (`0`): hedefin yüksekliğine eklenecek değer (0 = aynı seviye)

## Dikkat
- Varış noktasında blok olup olmadığını denetlemez; duvar dibindeki hedefte oyuncu bloğun içine girebilir.

## İlgili rehberler
- [Script iskeleti: main(c) ve olay nesnesi](../../rehberler/temeller/script-iskeleti.md)
- [Hata yakalama ve log](../../rehberler/temeller/hata-yakalama.md)
- [Bakılan varlığı bulma: rayTrace](../../rehberler/hedefleme/bakilan-varlik.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Baktırma: bakışı çevirme ve kilitleme](../../rehberler/hareket/baktirma.md)

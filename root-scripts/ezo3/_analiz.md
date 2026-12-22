# ezo3.js — analiz

[← ezo3.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef olarak 45 blok içindeki bir oyuncuya bakılmalıdır. Kullananın morph'u saklanır, uzuv pozları kare kare uygulanır ve hedefi izleyen enerji topu fırlatılır; top hedefe ulaşınca 600 hasar verir. Kol hareketi bitince eski morph geri verilir, topun patlaması beklenmez.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Aynı anda ikinci kez başlatılamaz (`AKTIF_KISILER`).
- Yalnızca `sahip` değerindeki oyuncu kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)

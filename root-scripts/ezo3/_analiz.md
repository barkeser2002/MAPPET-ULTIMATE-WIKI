# ezo3.js — analiz

[← ezo3.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef olarak bir oyuncuya bakılmalıdır. Kullananın morph'u saklanır, uzuv pozları kare kare uygulanır, ışın çizilir ve patlamadan sonra eski morph geri verilir.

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

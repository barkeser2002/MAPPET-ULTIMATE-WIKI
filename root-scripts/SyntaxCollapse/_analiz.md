# SyntaxCollapse.js — analiz

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kullananın çevresinde 5 saniye boyunca parçacıklar ve patlama sesleri çıkar, rastgele yerlerde küçük çukurlar açılır. 18 blok içindeki canlılara `effect` komutuyla olumsuz etkiler verilir. Son dalgada merkezde büyük bir çukur açılır; kaydedilen bloklar 15 saniye sonra geri konur.

## Giriş noktaları
- [main()](main.md): saldırıyı başlatır; sürerken yeniden başlamaz.

## Dikkat
- Yalnızca `SELF` değişkenindeki oyuncu kullanabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)

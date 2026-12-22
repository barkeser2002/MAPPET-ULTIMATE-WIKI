# m3rhaba.js — analiz

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Saldırganın konumuna göre kaçış yönü seçilir, oyuncuya hız verilir ve kaçış boyunca morph'un uzuv pozları kare kare değiştirilir. Bitince eski morph geri verilir.

## Giriş noktaları
- [main()](main.md): hasar alma tetikleyicisi.
- [dodgeFrame()](dodgeFrame.md): animasyonun her karesini uygular.

## Dikkat
- Yalnızca `CONFIG.sahip` değerindeki oyuncu için çalışır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Kaçınma: vurulunca yana sıçrama](../../rehberler/hasar/kacinma.md)
- [Hasarı yakalama ve engelleme](../../rehberler/hasar/hasari-yakalama.md)
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)

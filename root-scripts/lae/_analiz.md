# lae.js — analiz

[← lae.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedefe scoreboard etiketi verilir. Her saniye, bu etiketi taşıyanlara felç etkisi yeniden uygulanır ve duman parçacığı çıkar.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Etkiyi [laecoz](../laecoz/index.md) kaldırır.
- Döngünün bitiş koşulu yoktur: her çalıştırma sunucu yeniden başlayana kadar süren yeni bir döngü açar. Kullanmadan önce bir durdurma koşulu ekleyin.
- Felç etkisi Electroblob's Wizardry modundan gelir.

## İlgili rehberler
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)

# Çalışma O11: Ağırlıklı ödül çekilişi

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](agirlikli-odul-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önceki:** [B2](../baslangic/zar-at.md), [A12](../ilk-adimlar/sans-kutusu.md)

## Görev

Bir çekiliş fonksiyonu yaz:

- Her ödülün bir ağırlığı olsun: ağırlığı 60 olan ödül, 6 olandan on kat sık çıksın. Ağırlıkların toplamı 100 olmak zorunda değil.
- 1000 çekiliş yapıp her ödülün kaç kez çıktığını yazan bir `sina` fonksiyonu ekle.
- En nadir ödül art arda 30 çekilişte çıkmadıysa 30'uncuda kesin çıksın.

## İpuçları

- Ağırlıkları topla. 0 ile toplam arasında rastgele bir sayı seç. Listeyi gezerken ağırlıkları sayıdan düş; sayı sıfırın altına indiği ödül seçilir.
- Bir çubuk düşün: her ödülün çubuktaki payı ağırlığı kadar uzun. Rastgele sayı çubuğa atılan iğnedir.

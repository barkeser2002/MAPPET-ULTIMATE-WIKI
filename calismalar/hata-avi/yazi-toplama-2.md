# Hata avı H15: 5 altına 1 ekleyince 51

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yazi-toplama.md)

## Ders

- Dışarıdan gelen sayıyı ilk satırda çevir: tam sayı için `parseInt(x, 10)`, ondalık için `parseFloat(x)`. Sonra her yerde sayı olarak kullan.
- Çevirmenin sonucu `NaN` (sayı değil) olabilir. `isNaN` denetimi olmadan `NaN` hesaplara sızar; karşılaştırmalarda hep yanlış çıkar.
- Aralığı da denetle. `!bagis -500` kasayı boşaltırdı.
- Yazı nereden gelir: sohbet, yazı kutusu (`getString`), `getValue`, bölünmüş her metin. Sayı nereden gelir: `getNumber`, `getInt`, `getHp`.

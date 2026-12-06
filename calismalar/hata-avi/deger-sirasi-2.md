# Hata avı H4: Kaybolan değer

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](deger-sirasi.md)

## Ders

- Kural: önce değer, sonra zamanlama. Döngülerde de aynıdır: sayacı artır, yaz, sonra yeniden zamanla.
- Okunan her değeri `null` için sına. Fonksiyon başka bir yoldan (komutla, başka scriptten) çağrıldığında değer hiç konmamış olabilir.
- Kapanışla yazım bu hatayı kökten önler; değer bir değişkende taşınır: `c.scheduleScript(40, function (e) { patlat(e, 4); })`. Bu wiki'deki çözümler bu yüzden kapanış kullanır.

# Hata avı H18: Üç kez "Başla"

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dongude-son-deger.md)

## Ders

- Fonksiyona geçirilen argüman o anki değerin kopyasıdır. Döngüde zamanlama yapacaksan gövdeyi ayrı bir fonksiyona taşı.
- `forEach` da aynı işi görür, çünkü her eleman için fonksiyonu yeniden çağırır: `yazilar.forEach(function (yazi, i) { ... });`
- Aynı hata bir oyuncu listesinde "etki hep son oyuncuya gidiyor" diye görünür.
- Belirti "hep son değer" ya da `undefined` ise ve ortada gecikmeli bir fonksiyon varsa ilk bakılacak yer burasıdır.

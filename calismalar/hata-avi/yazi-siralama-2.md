# Hata avı H22: 100 puan, 20 puanın altında

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yazi-siralama.md)

## Ders

- Sayıda her zaman karşılaştırma fonksiyonu ver: küçükten büyüğe `a - b`, büyükten küçüğe `b - a`.
- Fonksiyon eksi döndürürse `a` öne geçer, artı döndürürse `b`, 0 ise sıra değişmez.
- `sort` diziyi yerinde değiştirir. Aslını korumak istiyorsan önce kopyala: `puanlar.slice().sort(...)`.
- Yazıda Türkçe harfler sona düşer (`"çilek"`, `"zeytin"`den sonra gelir), çünkü sıra karakter numarasına göredir.
- Aynı yanılgı karşılaştırmada: `"100" < "20"` doğrudur. State'ten yazı olarak okunan sayıyı önce çevir ([H15](yazi-toplama.md)).

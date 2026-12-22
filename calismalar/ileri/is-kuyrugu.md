# Çalışma İ7: Büyük işi tick'lere bölme

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](is-kuyrugu-2.md)

**Düzey:** ileri · **Süre:** 45 dk · **Önce oku:** [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md), [blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md) · **Önceki:** [O13](../orta/alan-doldurma.md)

## Görev

Bakılan bloğun çevresinde 41x41x20'lik bir alandaki bütün suyu camla değiştiren bir script yaz. Alan 33.620 bloktur; tek seferde yapılırsa oyun gözle görülür biçimde takılır.

- İş tick başına 800 bloğa bölünsün.
- Her saniye yüzde kaçta olduğu aksiyon çubuğunda yazsın, bitince kaç blok değiştiği söylensin.
- Aynı anda tek iş dönsün. `dur` fonksiyonu işi yarıda kessin.
- Başlatan oyuncu çıksa da iş bitsin.

## İpuçları

- İç içe üç döngüyü ortasında bırakıp sonraki tick'te sürdürmek zordur. Tek sayaç tut ve koordinatı sayaçtan hesapla.
- `n` bloğun sırasıysa: `x = n % EN`, `z = Math.floor(n / EN) % EN`, `y = Math.floor(n / (EN * EN))`.
- İşin durumu tek nesnedir. Kapanışla (closure) taşı; durdurma bilgisini ortak bir yerde tut.

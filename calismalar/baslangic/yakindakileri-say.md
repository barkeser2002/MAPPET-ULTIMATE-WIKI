# Çalışma B8: Yakındakileri say

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yakindakileri-say-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Önce oku:** [yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md), [Nashorn kuralları](../../rehberler/temeller/nashorn-kurallari.md)

## Görev

Oyuncunun 16 blok çevresini tarayan bir script yaz:

- Kaç oyuncu, kaç NPC ve kaç başka canlı olduğunu yazsın. Kendisini saymasın.
- En yakındaki oyuncunun adını ve uzaklığını söylesin; oyuncu yoksa bunu belirtsin.

## İpuçları

- `world.getEntities(x, y, z, yarıçap)` küre içindeki bütün varlıkları verir: yerdeki eşyalar ve oklar dahil.
- Dönen şey JavaScript dizisi değil, Java listesidir. `size()` ve `get(i)` ile gezilir; `filter`, `map` gibi dizi yardımcıları yoktur.
- En yakını bulmak için listeyi sıralamana gerek yok; gezerken en küçük uzaklığı ve sahibini sakla.

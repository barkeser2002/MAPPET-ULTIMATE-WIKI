# Çalışma O2: Bakılan oyuncuyu süreli dondurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sureli-dondurma-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Önce oku:** [bakılan varlık](../../rehberler/hedefleme/bakilan-varlik.md), [dondurma](../../rehberler/hareket/dondurma.md), [süreli etki](../../rehberler/zamanlama/sureli-etki.md)

## Görev

Sağ tıklayınca bakılan oyuncuyu 5 saniye donduran bir eşya scripti yaz:

- 20 blok içinde bakılan oyuncu yerinde ve bakışında kilitlensin.
- 5 saniye sonra kendiliğinden çözülsün.
- Hedef, süre dolmadan yeniden dondurulursa ilk dondurmanın zamanlayıcısı onu erken çözmesin.
- Yetenek 15 saniyede bir kullanılabilsin; hedef yokken bekleme süresi harcanmasın.

## İpuçları

- `p.rayTrace(mesafe)` varlıkları da görür. Sonuç `isEntity()` ise `getEntity()` hedefi verir; oyuncu olduğunu ve kendin olmadığını sına.
- Zamanlanmış çağrı iptal edilemez. Bunun yerine hedefin state'ine bitiş anını yaz; çözen fonksiyon "bu benim dondurmam mı" diye o değere baksın.

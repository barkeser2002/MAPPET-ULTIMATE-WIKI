# Süreli durumlar (timed states)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sureli-durumlar-2.md) · [sonraki](sureli-durumlar-4.md)

## Ayarlar ve komutlar

Bu özellik için McLib ayar ekranında ve komutlarda bir ayar bulunmamıştır (kodda `xpiry` ile yapılan aramada yalnızca yukarıdaki dosyalar çıkmıştır). Süreler durumla birlikte saklanır (aşağıya bakın).

## Kalıcılık (NBT)

| Yer | Dosya / anahtar | Not |
|---|---|---|
| Global durum | `states.json` (`EventHandler` / `Mappet.java:674`) | `States.serializeNBT` süreleri `$mappet.expiry` anahtarında bir **bileşik (compound)** olarak yazar. Değerler `long` (ms, duvar saati). |
| Oyuncu | `Character` içinde `"States"` anahtarı (`Character.java:153`, `170`) | Oyuncu verisinde yazılır, süreler de bunun içindedir. |
| NPC | `EntityNpc` içindeki `States` | Süreler durumla birlikte kaydedilir. |

- Süreler bir bileşik olduğu için eski sürümler bu anahtarı görmezse atlar. Durumların değerleri etkilenmez.
- Global durum: dünya her kaydedildiğinde (`WorldEvent.Save`, dünya 0) yalnızca içerik değiştiyse yazılır (`saveIfChanged`).
- Yükleme: `deserializeNBT` süreleri önce okur, sonra değerleri. Değeri olmayan süre kaydı kalabilir; süresi dolunca `expire` bunu değer olmadan atlar.

## Sınırlar ve dikkat edilecekler

- `setExpiry` bir durumun var olup olmadığına bakmaz. Olmayan bir durum için süre kaydedilir. Durum sonradan oluşturulursa, eski süre dolduğunda hemen silinir.
- `setNumber` / `setString` süreyi sıfırlamaz. Süreyi bozmamak istiyorsan `setExpiry` tekrar çağırmalısın. Aynı değer atandığında (`optimizations.state_skip_unchanged` açıksa) olay da gitmez, bu süreyi etkilemez.
- `add()` süreyi değiştirmez. Süreli bir sayaç için `add` kullanırsan süre dolunca toplam da silinir.

# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](kaydetme-yedekler.md) · [sonraki](kaydetme-yedekler-3.md)

| Gösterge / mesaj | Ne zaman | Dil anahtarı (tr_TR) |
|---|---|---|
| Sohbet: `Mappet kaydedemedi (<ad>): <neden>` | Yalnız hata durumlarında | `mappet.error.content.save` |

Hata nedenleri (`ContentSaveStatus`):

| Durum | id | Hata? | Neden | Dil anahtarı |
|---|---|---|---|---|
| `SAVED` | 0 | hayır | Kaydedildi | `mappet.gui.panels.save.saved` |
| `RENAMED` | 1 | hayır | Yeniden adlandırıldı | `mappet.gui.panels.save.renamed` |
| `DELETED` | 2 | hayır | Silindi | `mappet.gui.panels.save.deleted` |
| `DENIED` | 3 | evet | Bu içeriği düzenleme yetkisi yok | `mappet.gui.panels.save.denied` |
| `LOCKED` | 4 | evet | Başka bir düzenleme oturumu tarafından kilitli | `mappet.gui.panels.save.locked` |
| `FAILED` | 5 | evet | Sunucu yazamadı (ya da paket çözülemedi) | `mappet.gui.panels.save.failed` |

- Bilinmeyen bir id gelirse (daha yeni sunucu) `FAILED` sayılır; başarı olarak kabul edilmez (`ContentSaveStatus.fromId`).
- `ContentSaveStatus.isError()` yalnız `DENIED`, `LOCKED`, `FAILED` için `true` döner.

## Kayıt akışı

1. Editör içeriği NBT olarak serileştirir ve `SaveTracker` ile sunucunun son bildiği hal (derin kopya) karşılaştırılır. Aynıysa gönderilmez.
2. Gönderim `ContentChunker` ile parçalı paket olarak yapılır (`PacketContentDataChunk`).
3. Sunucu `ServerHandlerContentData` içinde parçaları birleştirir, yetkiyi kontrol eder, yazar ve `PacketContentSaveResult(type, ad, durum)` ile yanıt verir.
4. İstemci `ClientHandlerContentSaveResult` ile panele `handleSaveResult(ad, durum)` iletir; hata ise sohbete de yazılır.
5. Hata durumunda panel `SaveTracker.rejected()` çağırır (snapshot silinir, aynı içerik bir sonraki kayıtta yeniden gönderilir), listeyi sunucuyla yeniden eşitler.

# Görev paneli ve görev takipçisi (HUD)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](gorevler-takipci.md) · [sonraki](gorevler-takipci-3.md)

## Görev takipçisinin çizimi

| Konu | Değer / davranış |
|---|---|
| Yenileme | Metin her 5 oyun tikinde bir (`REFRESH_INTERVAL = 5`) yeniden kurulur. Sunucudan görev paketi gelince (`ClientHandlerQuest`, `ClientHandlerQuests`) hemen yenilenir (`invalidate()`). |
| Yeniden kurma nedenleri | Görev listesi nesnesi değişince, sayı, genişlik, başlık kaydırma veya görünüm (yeni/eski) değişince. |
| Yerleşim | `QuestTrackerLayout`: başlık satırı 16 px, başlık satırı aralığı 10 px, hedef satırı aralığı 12 px, görevler arası boşluk 6 px. Yeni görünümde kart 3 px daha uzundur. |
| Köşe sırası | 0 sağ üst, 1 sol üst, 2 sağ alt, 3 sol alt. Sağ köşeler için `x` ekranın sağ kenarından, alt köşeler için `y` alt kenarından sayılır. |
| Ekran dışı | Takipçi, ölçek uygulandıktan sonra ekran dışına taşmayacak şekilde sıkıştırılır. |
| Tamamlanan görev | Eski görünüm: başlık altın renkte (`§6`). Yeni görünüm: başlık vurgu rengi (oyuncunun McLib birincil rengi). |
| Tamamlanan hedef | Eski görünüm: beyaz; tamamlanmayan: gri. Yeni görünüm: vurgu rengi / yumuşak metin rengi. |
| Yaratıcı mod | Oyuncu yaratıcı modda ise görevin kimliği (`id`) başlığın yanında küçük kutuda görünür. |
| Başlık kaydırma kapalıysa | Başlık tek satırda kalır, genişlik aşarsa taşar. |

Eski ve yeni görünüm (`gui.new_look`) aynı yerleşim kurallarını kullanır. Yeni görünümde her görev, koyu yarı saydam ve ince kenarlıklı bir karttır (`QuestTrackerCard`).

## Ayarlar ve komutlar

Ayarlar McLib ayar ekranında `gui` kategorisinde yer alır (kaynak: `Mappet.java`, satır 401-416). Tümü istemci tarafı görünüm ayarıdır.

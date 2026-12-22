# Görev paneli ve görev takipçisi (HUD)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](gorevler-takipci-2.md)

Görev takipçisi, oyuncunun aktif görevlerini ekranın bir köşesinde gösteren HUD bileşenidir. Oyuncu tarafından ayarlanır; harita yapımcısı ve sunucu sahibi görev editöründen görev tanımlar, oyuncu ekranda takibi görür. Görev paneli ve görev zinciri paneli ise harita yapımcısının görev ve görev zinciri düzenlediği editör ekranlarıdır.

## Nasıl kullanılır

Görev takipçisi (oyuncu tarafı):

1. Oyuncu bir görev kabul ettiğinde görevler, sunucudan gelen paketle kendi `Quests` listesine yazılır. Takipçi bu listeyi `RenderingHandler` üzerinden her HUD karesinde (`RenderGameOverlayEvent.Post`, tür `ALL`) çizer.
2. Yalnız `visible` olan görevler gösterilir. Gösterilecek sayı `quest_tracker_count` ile sınırlanır (en fazla 10). Değer `0` ise takipçi gizlenir.
3. Takipçinin yeri `quest_tracker_anchor` (köşe), `quest_tracker_x`, `quest_tracker_y` ile belirlenir. Genişlik ve ölçek ayrıca `quest_tracker_width` ve `quest_tracker_scale` ile ayarlanır.
4. Görev başlığı kaydırılsın mı, `quest_tracker_wrap_titles` ile seçilir.

Görev editörü (harita yapımcısı):

1. Dashboard içinde görev panelini aç ve soldaki listeden bir görev seç ya da yeni görev oluştur.
2. Sağdaki düzenleme alanında alanları doldur, her değişiklik açık görev verisine yazılır ve kaydedince sunucuya gider.
3. Görevi oyuncuya çalıştırmak için panelin çalıştır düğmesini (oynat simgesi) kullan. Bu düğme önce kaydeder, sonra oyuncunun sohbetine `/mp quest accept <oyuncu-uuid> <görev-id>` komutunu gönderir.

# Görev paneli ve görev takipçisi (HUD)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](gorevler-takipci-4.md)

- Bir düğüm seçilince `GuiQuestNodePanel` açılır. Yeni görünümde sağda `GuiNodePanel.COLUMN_WIDTH` (250 px) genişliğinde bir sütun olur. Eski görünümde sağ kenardan 16 px içeride, 240 px genişlikte bir kutudur.
- Hiçbir zincir seçili değilken editör alanında boş durum metni görünür (yeni görünüm: "Düzenlemeye başlamak için listeden bir görev zinciri seçin veya oluşturun...", eski görünüm: "...sağdaki listeden...").

## Arayüz nasıl çalışır

- Görev takipçisi bir tuşla açılmaz, HUD'a her zaman çizilir (görev yoksa ya da sayı 0 ise çizilmez).
- Görev paneli dashboard içinde açılır (`GuiMappetDashboard`); yeni görünüm `GuiMappetDashboard.isNewLookEnabled()` ile seçilir.
- Alanlar değiştikçe veri nesnesine yazılır. Sunucuya kayıt diğer içerik panelleriyle aynıdır: `Ctrl+S`, yeni görünümdeki **Kaydet** düğmesi, başka göreve geçmek ya da paneli kapatmak. Çalıştır düğmesi de önce kaydeder.
- Görev takipçisi, görev paneli ve günlük ekranı aynı renk sabitlerini (`LookColors`) kullanır.

## Sınırlar ve dikkat edilecekler

- Takipçi yalnız görünür (`visible`) görevleri sayar; gizli görevler sayı sınırına dahil edilmez.
- Metin 5 tikte bir yenilenir: görev ilerlemesi en fazla yaklaşık 0,25 saniye gecikebilir. Sunucudan gelen görev paketlerinde yenileme hemen yapılır.
- Takipçi konumu ekran boyutuna göre sıkıştırılır; ayar değeri ile çizilen konum aynı olmayabilir.
- Görev paneli, ödül türü olarak yalnız eşya yığını ödülünü ekler. Başka ödül türleri GUI'de yoktur.
- Görev zinciri paneli düzenleyicisi `GuiNodeGraph` ve `GuiNodePanel` bileşenlerini kullanır; düğüm düzenlemesinin ayrıntıları bu konunun dışındadır.

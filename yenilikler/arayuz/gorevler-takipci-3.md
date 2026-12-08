# Görev paneli ve görev takipçisi (HUD)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](gorevler-takipci-2.md) · [sonraki](gorevler-takipci-4.md)

| Ayar yolu | Ekrandaki ad (tr_TR) | Tür | Varsayılan | Aralık | Açıklama |
|---|---|---|---|---|---|
| `gui.quest_tracker_count` | Takip edilen görev sayısı | tamsayı | 3 | 0 - 10 | 0 takipçiyi gizler |
| `gui.quest_tracker_anchor` | Görev takipçisi köşesi | tamsayı (mod) | 0 | 0 - 3 | 0 Sağ üst, 1 Sol üst, 2 Sağ alt, 3 Sol alt |
| `gui.quest_tracker_x` | Görev takipçisi X | tamsayı | 0 | 0 - 1000 | Bağlı olunan yatay kenardan piksel |
| `gui.quest_tracker_y` | Görev takipçisi Y | tamsayı | 60 | 0 - 1000 | Bağlı olunan dikey kenardan piksel |
| `gui.quest_tracker_width` | Görev takipçisi genişliği | tamsayı | 160 | 80 - 400 | Piksel; uzun satırlar alt satıra kayar |
| `gui.quest_tracker_scale` | Görev takipçisi ölçeği | ondalık | 1.0 | 0.5 - 3.0 | 1 normal boyut |
| `gui.quest_tracker_wrap_titles` | Görev başlıklarını kaydır | evet/hayır | evet (true) | - | Kapalıysa uzun başlık taşar |

İlgili diğer GUI ayarları (aynı kategori):

| Ayar yolu | Ad (tr_TR) | Varsayılan | Not |
|---|---|---|---|
| `gui.new_look` | Yeni görünüm | true | Görev takipçisi, görev paneli ve diğer ekranların görünümünü seçer |
| `gui.quest_preview_rewards` | Görev ödüllerini önizle | true | Günlük ekranında ödül önizlemesi |

Komut: Görev takipçisinde komut yoktur. Görev panelinin çalıştır düğmesi `/mp quest accept <uuid> <görev-id>` komutunu gönderir.

## Görev paneli (editör)

Görev paneli `GuiQuestPanel` sınıfındadır. Yerleşimi iki modda çalışır.

Yeni görünüm (`setupNewLayout`): dört kart alt alta gelir.

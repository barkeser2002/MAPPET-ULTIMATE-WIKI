# Görev paneli ve görev takipçisi (HUD)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](gorevler-takipci-3.md) · [sonraki](gorevler-takipci-5.md)

| Kart | Ad (tr_TR) | İçerik |
|---|---|---|
| Genel | Genel | Başlık, açıklama (`story`), "İptal edilebilir" ve "Anında" anahtarları |
| Hedefler | Hedefler | Hedef listesi; kartın başlığındaki `+` simgesi açılır menü verir |
| Ödüller | Ödüller | Ödül listesi; `+` simgesi açılır menü verir |
| Tetikleyiciler | Tetikleyiciler | Kabul, reddetme ve tamamlanma tetikleyicileri (`GuiTriggerElement`) |

Eski görünüm (`setupLayout`): tek uzun sütun, her etiket siyah kutulu, `+` simgesi etiketin sağında.

Hedef ekleme menüsü (`GuiObjectives.getAdds`):

| Menü satırı (tr_TR) | Sınıf |
|---|---|
| Öldürme hedefi ekle | `KillObjective` |
| Toplama hedefi ekle | `CollectObjective` |
| Durum hedefi ekle | `StateObjective` |
| Diyalog okuma hedefi ekle | `StateObjective` + `dialogue_read("...", subject)` ifadesi içeren `DialogueConditionBlock` |

Ödül ekleme menüsü (`GuiRewards.getAdds`): yalnız "Eşya yığını ödülü ekle" (`ItemStackReward`).

Yeni görünümde her hedef ve ödül, başlık satırında (`GuiQuestEntryHeader`, 12 px yükseklik) tür adı ve sağda kaldırma simgesi taşıyan alt kart olur. Kaldırma simgesi, bağlam menüsündeki "kaldır" ile aynı işi yapar.

## Görev zinciri paneli

`GuiQuestChainPanel` zincir düzenleyicisidir. Sol listeden seçilen zincir, düğüm grafiği (`GuiNodeGraph<QuestNode>`) olarak açılır.

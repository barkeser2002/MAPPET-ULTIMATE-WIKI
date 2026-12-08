# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](tetikleyici-kosul-editorleri-2.md)

Harita yapımcısının bir tetikleyici (olay bloklarının listesi) ya da koşul (blok listesi) düzenlediği pencereler. Bir blok listesine tip seçerek blok ekler, bloğu seçip alanlarını doldurur. Sunucu sahibi için değişiklik yok; bu pencereler yalnız düzenleyicide çalışır.

## Nasıl kullanılır

Tetikleyici düzenleyicisi:

1. Tetikleyici alanını içeren bir editörde (ör. NPC, bölge, eşya ya da global tetikleyici) düğmeye tıkla. Düğme `mappet.gui.trigger.edit` = "Tetikleyicileri düzenle..." yazar. Yeni görünümde düğmenin sağında blok sayısı görünür (`0` için "boş", `1` için "1 blok", daha fazlası için "N blok").
2. Pencere (`GuiOverlay`, 0.55 × 0.75 oran) açılır. Sol sütunda blok listesi, sağda seçili bloğun editörü durur.
3. Blok eklemek için üç yol var:
   - Listenin başlığındaki **+** düğmesi (yeni görünüm, ipucu `mappet.gui.triggers.context.add`).
   - Listeye sağ tıklayıp "Tetikleyici ekle..." (`mappet.gui.triggers.context.add`).
   - Açılan menüden "<tür> tetikleyicisi ekle" (`mappet.gui.triggers.context.add_trigger`). Menü, `CommonProxy.getTriggerBlocks().getKeys()` sırasıyla dolar.
4. Seçili bloğun alanlarını sağdaki editörde doldur. Değişiklikler anında bloğa yazılır; ayrı bir "kaydet" adımı yoktur (kayıt, ana editörün kendi kaydetmesine bağlıdır).
5. Listede bloğu sürükleyerek sırasını değiştir (`list.sorting()`; sıra, tetikleme sırasıdır).
6. Blok satırında sağ tıklayarak kopyala, sil ya da (panoda `_TriggerType` içeren bir JSON varsa) yapıştır.

Koşul düzenleyicisi:

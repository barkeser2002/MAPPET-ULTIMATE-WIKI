# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](blok-ekranlari-4.md) · [sonraki](blok-ekranlari-6.md)

## Koşul modeli bloğu

- Blok her `frequency` tick'te bir, dünyadaki her oyuncu için model listesini değerlendirir (`TileConditionModel.updateServer`).
- Birden fazla koşul doğruysa listede en son doğru olanın morph'u seçilir (döngü her doğru morph'ta değiştirir).
- Sonuç, oyuncuya `PacketEditConditionModel` ile gönderilir. Morph değişmediyse atlanır, ama her 60 tick'te bir yeniden gönderilir (`tick % 60`).
- İstemcide blok yalnızca `updateMorph()` çalıştırır.
- Oyuncu çıkınca ya da başka dünyaya geçince `forget(UUID)` ile kaydı silinir.

## Özel işlevsellik bloğu

- Tek blokta üç şeyi birleştirir: bölge + tetikleyici (kutu dahil) + yayıcı; ayrıca bir koşul modeli bloğu gömülüdür.
- Sunucu tarafı tek bir `/mp profile` satırı kullanır (`TICK` türü, `profileName()` = "functionality block"). Gömülü koşul modeli kendi satırını ayrıca saymaz (`updateServer()` çağrılır).

## Özel eşya/blok ekranı (`GuiCustomBlockScreen`)

- Açılış: elde özel blok eşyası varken "Open item editor" tuşu (`KeyboardHandler`, varsayılan END, kategori Mappet). Sunucu tarafında `SecurityUtils.canUse(... BLOCKS)` ile izin kontrol edilir (`ServerHandlerCustomBlockInfo`).
- Sekmeler (Tab tuşu ile geçiş, `mappet.gui.custom_block.cycle_custom_block_tabs`):

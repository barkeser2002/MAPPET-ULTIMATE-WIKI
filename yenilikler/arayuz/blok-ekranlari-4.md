# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](blok-ekranlari-3.md) · [sonraki](blok-ekranlari-5.md)

## Özel işlevsellik bloğu

- Tek blokta üç şeyi birleştirir: bölge + tetikleyici (kutu dahil) + yayıcı; ayrıca bir koşul modeli bloğu gömülüdür.
- Sunucu tarafı tek bir `/mp profile` satırı kullanır (`TICK` türü, `profileName()` = "functionality block"). Gömülü koşul modeli kendi satırını ayrıca saymaz (`updateServer()` çağrılır).

## Özel eşya/blok ekranı (`GuiCustomBlockScreen`)

- Açılış: elde özel blok eşyası varken "Open item editor" tuşu (`KeyboardHandler`, varsayılan END, kategori Mappet). Sunucu tarafında `SecurityUtils.canUse(... BLOCKS)` ile izin kontrol edilir (`ServerHandlerCustomBlockInfo`).
- Sekmeler (Tab tuşu ile geçiş, `mappet.gui.custom_block.cycle_custom_block_tabs`):

| Sekme (tr_TR) | Anahtar | İçerik |
|---|---|---|
| Genel | `core` | Başlık, lore, sertlik, direnç, ışık, ses, katı çarpışma |
| Görünüm | `surface` | Doku ya da morph (`appearanceMode`), ayrı envanter morph'u |
| Envanter | `shelf` | Envanter dönüşümleri |
| Elde (üçüncü şahıs) | `carry_rig` | Elde dönüşümü |
| Elde (birinci şahıs) | `grip_rig` | Birinci şahıs dönüşümü |
| Yerleştirilmiş | `placed_rig` | Dünyaya yerleşmiş blok dönüşümü |
| Tetikleyiciler | `hooks` | Kayıtlı tetikleyici listesi ve düzenleyici |

- Tetikleyici listesinde şu anahtarlar bulunur (`CustomBlockProps.registered`): `place_block`, `break_block`, `interact_with_block` (varsayılan seçili), `hit_block`, `on_step`, `explode_block`, `entity_collide`, `neighbor_changed`, `redstone_changed`. Her biri için açıklama metni de vardır.

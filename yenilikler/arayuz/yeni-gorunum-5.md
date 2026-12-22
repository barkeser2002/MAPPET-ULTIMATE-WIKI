# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](yeni-gorunum-4.md) · [sonraki](yeni-gorunum-6.md)

## Renkler (LookColors)

| Ad | Değer (ARGB) | Kullanım |
|---|---|---|
| `NAV` | `0xff151a20` | Panel gezintisi |
| `LIST` | `0xf0131820` | İçerik listesi |
| `HEADER` | `0xff141920` | Üst çubuk |
| `EDITOR` | `0xe6101317` | Düzenleyici arkası (yarı saydam) |
| `BORDER` | `0xff232a33` | Sütun çizgileri |
| `TEXT` | `0xffe6e9ee` | Ana metin, içerik adı |
| `TEXT_SOFT` | `0xffc4cbd5` | İkincil metin |
| `MUTED` | `0xff8a94a3` | Grup başlıkları, yol ayraçları |
| `HOVER` | `0x14ffffff` | Üzerine gelme |
| `SAVED` / `UNSAVED` / `READ_ONLY` | `0xff55dd77` / `0xffffb347` / `0xff8a94a3` | Durum |

- Vurgu rengi sabit değildir: oyuncunun McLib ana rengi (`McLib.primaryColor`) kullanılır (`LookDraw.accent()`).
- `LookColors.withAlpha(rgb, alpha)` RGB'ye 0-255 arası alfa ekler.

## Script API

Yok. Bu konu yalnızca istemci arayüzüdür.

## Ayarlar ve komutlar

| Yol (kategori.anahtar) | Tür | Varsayılan | Aralık | Taraf |
|---|---|---|---|---|
| `gui.new_look` | Boolean | `true` | - | Yalnızca istemci (`markClientSide()`) |

- Ayar `Mappet.guiNewLook` alanına okunur (`Mappet.java`). `GuiMappetDashboard.isNewLookEnabled()` `null` ise de `true` sayar.
- Ayar ekranındaki açıklaması: "Paneli yeni görünümde gösterir: paneller solda adlarıyla ve gruplu, içerik listesi yanında, editörün üstünde yol, kayıt durumu ve Kaydet düğmesi olan bir çubuk. Eski görünüme dönmek için kapat; değişiklik panel bir sonraki açılışında geçerli olur."
- Komut yoktur.

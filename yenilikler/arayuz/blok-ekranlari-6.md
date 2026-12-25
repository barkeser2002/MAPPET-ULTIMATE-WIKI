# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](blok-ekranlari-5.md) · [sonraki](blok-ekranlari-7.md)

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

## Boyut paneli (`GuiDimensionPanel`)

Bu bir blok ekranı değil, Mappet panelinin "boyutlar" sekmesidir (`GuiMappetRunPanel<MappetDimension>`). Boyutu düzenler, kaydeder ve komutla çalıştırır.

| Düğme | Gönderilen komut (kod) |
|---|---|
| Bu boyuta ışınlan | Önce kaydeder, sonra `/mp dimension tp <oyuncu> <boyut adı>` |
| Bu boyutu şimdi kaydet ve başlat | Önce kaydeder, sonra `/mp dimension init <boyut adı>` |
| Ana dünyanın doğma noktasına dön | `/mp dimension overworld` |
| Boyut ışınlanmasından önce kaydedilen son konuma dön | `/mp dimension back` |

Bu düğmeler Mappet 1.3.38 ve üstünde çalışır; `/mp dimension` komutu onunla geldi: [yeni boyut](../../rehberler/bloklar/yeni-boyut.md). Eski sürümlerde sohbette hata çıkar, orada scriptten [`teleportToDimension`](../../api/IScriptPlayer/teleportToDimension.md) kullan.

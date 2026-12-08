# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](blok-ekranlari-4.md) · [sonraki](blok-ekranlari-6.md)

## Boyut paneli (`GuiDimensionPanel`)

Bu bir blok ekranı değil, Mappet panelinin "boyutlar" sekmesidir (`GuiMappetRunPanel<MappetDimension>`). Boyutu düzenler, kaydeder ve komutla çalıştırır.

| Düğme | Gönderilen komut (kod) |
|---|---|
| Çalıştır (`run`) | Önce kaydeder, sonra `/mp dimension tp <oyuncu> <boyut id>` |
| Başlat (`initializeDimension`) | Önce kaydeder, sonra `/mp dimension init <boyut id>` |
| Overworld'e git | `/mp dimension overworld` |
| Son konuma dön | `/mp dimension back` |

- Yeni boyut id'si `findNextDimensionId()` ile verilir: 7'den başlar, kayıtlı boyutları ve `-1`, `0`, `1` değerlerini atlar.
- Ön ayar (preset) işlemleri de panelde: klonla, dışa aktar, içe aktar, uygula (`cloneSettings`, `exportPreset`, `importPreset`, `applyPreset`).
- `ShownChildren<T>` (saf Java, McLib'e bağlı değil): bir kolonun gösterilen çocuklarını tutar. `update(Predicate)` yalnızca gösterilen çocuklar değiştiyse yeni listeyi döndürür, değişmediyse `null`. Panel bunu `showIn` / `relayoutForm` / `refill` ile kullanır: McLib kolonu gizli çocukların yerini boş bırakır, bu yüzden yalnızca görünenler kolona konur.

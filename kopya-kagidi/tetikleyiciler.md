# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](tetikleyiciler-2.md)

Mappet panelinde sunucu ayarlarındaki tetikleyiciler ve scripte verdikleri. Anlatımı: [tetikleyiciler rehberi](../rehberler/temeller/tetikleyiciler.md). Eşyaya bağlananların listesi ayrıdır: [eşya tetikleyicileri](../rehberler/esya-tetikleyici/tetikleyici-degerleri.md).

Değerler `c.getValue("ad")` ile okunur. **İptal** sütununda "evet" yazıyorsa `c.cancel()` olayı durdurur; "hayır" yazanda çağrının etkisi yoktur.

## Blok

Dördünde de subject oyuncudur, object yoktur.

| Tetikleyici | Değerler | İptal | Ne zaman |
| --- | --- | --- | --- |
| `block_break` | `block`, `meta`, `x`, `y`, `z` | evet | Blok kırılırken |
| `block_place` | `block`, `meta`, `x`, `y`, `z` | evet | Blok konurken |
| `block_interact` | `block`, `meta`, `x`, `y`, `z`, `hand` | evet | Bloğa sağ tık |
| `block_click` | `x`, `y`, `z`, `hand` | evet | Bloğa sol tık, hayatta kalma kipinde |

## Oyuncu

Subject her zaman oyuncudur.

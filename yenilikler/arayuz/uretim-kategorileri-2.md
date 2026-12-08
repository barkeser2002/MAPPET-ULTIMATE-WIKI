# Üretim masası tarif kategorileri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](uretim-kategorileri.md) · [sonraki](uretim-kategorileri-3.md)

| Metot | Dönüş | Açıklama |
|---|---|---|
| `static normalize(String category)` | `String` | `null` → `""`, diğerleri trim edilir |
| `hasTabs()` | `boolean` | En az bir kategori varsa `true` |
| `getTabs()` | `List<Tab>` | Salt okunur sekme listesi |
| `recipes(int tab)` | `List<Integer>` | Sekmenin listelediği tarif indeksleri (masa sırasıyla). Sekme yoksa / aralık dışıysa hepsi |
| `find(Tab tab)` | `int` | Önceki sekmeyi bul; yoksa `0` (Tümü) |
| `tabShowing(int recipe, int currentTab)` | `int` | Tarif mevcut sekmede değilse `0` döner (kısayol için) |
| `recipeIn(int tab, int currentRecipe)` | `int` | Sekmede mevcut tarif varsa o; yoksa sekmenin ilk tarifi; sekme boşsa `-1` |

`CraftingCategories.Tab` (`kind`, `category`) ve `Kind` enum: `ALL`, `CATEGORY`, `OTHER`.

## Sekme düzeni (`CraftingTabLayout`)

- `CraftingTabLayout.wrap(int[] widths, int room, int gap)`: sekmeleri soldan sağa yerleştirir; sığmayan sekme yeni satıra geçer. Sonuç: `x[]`, `row[]`, `w[]`, `rows`.
- `height(int tabHeight, int rowGap)`: satırların toplam yüksekliği (sekme yoksa `0`).

## Arayüz nasıl çalışır (oyuncu ekranı)

**Ekran açılışı** (`GuiCraftingTableScreen`): Ekran açıldığında yeni görünüm (Style A) açıksa kart başlıkta "Üretim masası" (`mappet.gui.crafting.screen_title`) ve masa başlığı ile çizilir; kart ortada, en fazla 480 px genişlikte, üstten başlık altında. Eski görünümde kart `y=20`'den başlar ve başlık ekranın üstünde ortalanır.

# Üretim masası tarif kategorileri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](uretim-kategorileri-3.md)

- Eski görünümde tarif listesi solda 120 px, editör sağda.
- "Oynat/aç" düğmesi önce kaydeder, sonra `/mp crafting open <oyuncu-uuid> <masa-id>` komutunu gönderir.

## Dil anahtarları

| Anahtar | en_US | tr_TR |
|---|---|---|
| `mappet.gui.crafting.recipe.category` | Category | Kategori |
| `mappet.gui.crafting.recipe.category_tooltip` | Recipes with the same category are shown under one tab of the crafting table. Leave it empty for no category. | Aynı kategorideki tarifler üretim masasında bir sekmede gösterilir. Kategorisiz bırakmak için boş bırakın. |
| `mappet.gui.crafting.tabs.all` | All | Tümü |
| `mappet.gui.crafting.tabs.other` | Other | Diğer |

## Script API

- Script API'de tarif kategorisi için **metot yok**. `api/scripts` altında "crafting" geçen bir sınıf bulunmadı; `Mappet.java` yalnızca `CraftingManager`'ı oluşturur.
- Scriptten kategori okumak ya da yazmak mümkün değildir.

## Ayarlar ve komutlar

Kategoriye özel bir ayar veya komut yoktur. Kategori, tarifin kendi NBT verisidir ve üretim masası kaydıyla birlikte saklanır.

## Sınırlar ve dikkat edilecekler

- Sekmeler yalnızca oyuncu ekranında görünür. Yönetici editöründe kategori filtresi yoktur.
- Kategori adları büyük-küçük harf duyarlıdır; yazım farkı yeni bir sekme oluşturur.
- "Diğer" sekmesi yalnızca kategorisiz tarif varsa çıkar. Hiçbir tarifte kategori yoksa sekme hiç çıkmaz.
- Sekme sırası sabittir (ilk görülme sırası); elle sıralama yoktur.
- Kategori adı trim edilir ama başka biçim kontrolü yoktur; renk kodları (§) sekme etiketinde işlenir (`TextUtils.processColoredText`).
- Yapım isteğinde indeks tüm masaya göre hesaplanır; sekme değiştirmek tarif indeksini değiştirmez.

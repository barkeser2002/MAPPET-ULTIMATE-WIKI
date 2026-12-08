# Üretim masası tarif kategorileri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](uretim-kategorileri-2.md)

Her üretim masası tarifi bir kategoriye konabilir. Oyuncunun üretim masası ekranında aynı kategorideki tarifler tek sekmede toplanır. Harita yapımcısı kategoriyi editörde yazar; oyuncu ekranda sekmeleri görür.

## Nasıl kullanılır

1. Dashboard'da üretim masası panelini aç ve bir üretim masası seç.
2. Bir tarif seç (ya da `+` ile yeni tarif ekle).
3. Tarif alanlarında **Kategori** (`mappet.gui.crafting.recipe.category`) alanına bir ad yaz. Boş bırakılırsa tarif kategorisizdir.
4. Üretim masasını kaydet. Kategori alanı tarifle birlikte kaydedilir.
5. Oyuncu masayı açtığında:
   - Hiçbir tarifte kategori yoksa ekranda sekme yoktur; tüm tarifler tek liste olarak görünür (eski davranış).
   - En az bir tarifte kategori varsa, üstte sekmeler çıkar: **Tümü**, her kategori için bir sekme ve kategorisiz tarif varsa **Diğer**.

Sekme sırası: önce **Tümü**, sonra kategoriler tariflerin masada göründüğü sırayla (ilk görülen önce), en sonda **Diğer** (yalnız kategorisiz tarif varsa).

## Veri modeli (`CraftingRecipe`)

| Alan | Tür | Varsayılan | NBT |
|---|---|---|---|
| `category` | `String` (public) | `""` | `Category` (yalnız boş değilse yazılır) |

- Okurken anahtar yoksa `""` olur; eski dünyalardaki tarifler değişmeden çalışır.
- Kaydederken `category` `null` veya boşsa `Category` etiketi hiç yazılmaz.
- Kayıtta baş/son boşluk temizlenir (`GuiCraftingRecipeEditor`: `text.trim()`). Gruplama `CraftingCategories.normalize` ile yapılır: `null` ve boş/boşluk = kategorisiz, büyük-küçük harf **duyarlı** (`Savaş` ≠ `savaş`).

## Sekme mantığı (`CraftingCategories`)

Kurucu: `new CraftingCategories(List<String> recipeCategories)` (tariflerin sırasıyla, her tarif için bir değer).

# Üretim masası tarif kategorileri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](uretim-kategorileri-2.md) · [sonraki](uretim-kategorileri-4.md)

**Sekme çubuğu** (`GuiCraftingTabs`, `GuiCrafting` içinde `tabs`):
- Kurucu: `GuiCraftingTabs(Minecraft mc, boolean flat, IntConsumer callback)`. `flat` = yeni görünüm.
- Yeni görünüm: düz sekmeler, sekme yüksekliği 16 px. Eski görünüm: McLib düğmeleri, 20 px; seçili sekmenin altında 2 px çizgi (`McLib.primaryColor`).
- Sekme aralığı 2 px; sekme genişliği yazı genişliği + 14 px. Dar ekranda sekmeler alt satıra geçer.
- Sekme yoksa çubuk 0 px yüksekliğindedir; tarif listesi sekme çubuğunun altından başlar.
- Tıklayınca `callback` sekme indeksini alır.

**Sekme seçimi** (`GuiCrafting`):
- Masa değiştiğinde (`set(table)`): önceki sekme aynı kategoriyle hâlâ varsa seçili kalır; yoksa Tümü.
- Sekme seçilince (`pickTab`): seçili tarif yeni sekmede de varsa seçili kalır, yoksa sekmenin ilk tarifi seçilir.
- Kısayol tuşu (hotkey) ile tarif seçilirse ve tarif mevcut sekmede değilse sekme **Tümü**'ne geçer.
- Yapım isteği (`PacketCraft`) tarifin indeksini **tüm masada** sayar, seçili sekmede değil. Sunucu da masanın tamamını sayar.

## Yönetici paneli (`GuiCraftingTablePanel`)

- Editörde sekme yoktur; tarif listesi her zaman masanın tüm tariflerini gösterir.
- Kategori alanı tarif editöründe serbest metin kutusudur (`GuiCraftingRecipeEditor.category`, `GuiTextElement`). Açılır liste yoktur; mevcut kategorileri önermez.
- Alan tooltip'i: `mappet.gui.crafting.recipe.category_tooltip`.
- Yeni görünümde panel üç kart kullanır: masa kartı (başlık, buton yazısı), tarifler kartı (sol, 160 px, `+` düğmesi kart başlığında) ve seçili tarifin kartları (sağ). Tarif editörü "Tarif" kartında başlık, açıklama ve kategori alanlarını gösterir.

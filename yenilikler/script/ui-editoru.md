# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](ui-editoru-2.md)

Harita yapımcısının `UIScreen` (ekran) verisini görsel olarak düzenlediği dashboard paneli. Bileşen ağacını sol/orta alanda, canlı önizlemeyi ve denetçiyi (inspector) sağda gösterir. Ekranı bir `mappet.createUI(...)` JS scriptine dışa aktarır ve panodaki scripti geri içe aktarır. Kullanıcı: harita yapımcısı ve sunucu sahibi.

## Nasıl kullanılır

1. Mappet panelinde **Arayüzler** bölümünden bir ekran seç. Ekran seçilmeden araç çubuğu düğmeleri ve denetçi görünmez (`fill()` içinde `hasData` kontrolü).
2. Bileşen ekle: denetçinin en üstündeki **Bileşen ekle** (`Icons.ADD`) düğmesi bağlam menüsü açar. Menüde şu türler var: label, text, button, icon, graphics, textbox, textarea, toggle, trackpad, strings, item, morph, clickarea, progress, sound, layout, column, row, grid.
3. Bileşen seçimi: bileşen listesinden bir satıra tıkla. Seçili bileşen denetçide açılır. Hiçbir bileşen seçili değilse denetçi **Arayüz kökü** (`ui_root`) özelliklerini gösterir.
4. Ağaç düzeni: **Bileşeni kaldır**, **yukarı taşı**, **aşağı taşı** düğmeleri. Kök (root) silinemez ve taşınamaz (`removeSelectedComponent` ve `moveSelectedComponent` kökte çıkar). Kapsayıcı (layout, column, row, grid) seçiliyken eklenen bileşen o kapsayıcının içine girer; değilse seçili bileşenin kardeşi olarak eklenir.
5. Denetçi sekmeleri: **Özellikler** (`properties`) ve **Davranış** (`behavior`). Davranış sekmesinde tetikleyici eylemleri (`GuiTriggerElement`) ve JS işleyicisi (`GuiTextEditor`) bulunur; ikisi de yalnız kimliği olan bileşende ve kökte (kapanış için) kullanılabilir. Kısayol tuşları ve sağ tık menüsü öğeleri **Özellikler** sekmesinin **Etkileşimler** bölümündedir.

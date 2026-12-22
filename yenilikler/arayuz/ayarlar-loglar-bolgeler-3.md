# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](ayarlar-loglar-bolgeler-2.md) · [sonraki](ayarlar-loglar-bolgeler-4.md)

### Bölgeler (`GuiRegionPanel`)

1. "Bölgeler" panelini aç (lang: `mappet.gui.panels.regions`). Liste, dünyadaki yüklü tüm bölge bloklarını (`ReflectionUtils.getGlobalTiles`) gösterir.
2. Listeden bir blok seç; sağda düzenleyici açılır.
3. Satır metni: ilk şeklin türü ve bloğun konumu, örn. `Kutu (10, 64, -3)`. Şekil yoksa yalnızca konum.
4. Kenar çubuğunu `N` tuşuyla veya üstteki ok simgesiyle aç/kapat.
5. Düzenleyici alanları (`GuiRegionEditor`): geçilebilir (passable), varlıkları kontrol et, etkin (koşul), gecikme (min 0), güncelleme (min 1), giriş/çıkış/tick tetikleyicileri, durum yaz (durum kimliği, hedef, ekle, bir kez), şekiller (`+` ile Kutu eklenir).

### Koşul modelleri (`GuiConditionModelPanel`)

1. "Koşul modelleri" panelini aç (lang: `mappet.gui.panels.condition_models`).
2. Listeden bir blok seç. Satır metni: model sayısı ve konum, örn. `(2) (10, 64, -3)`.
3. Üstte blok ayarları (`Blok ayarları`), altta **Model listesi**.
4. Model listesinde düğmeler: Ekle, Kaldır, Yukarı taşı, Aşağı taşı.
5. Bir model seçilince ortada modelin kartı ve altında dönüşüm (taşıma / ölçek / döndürme) alanları görünür.

## Liste taşıma (ListMoves)

`utils/ListMoves.java` tek bir yardımcı metot içerir:

```java
public static <T> boolean move(List<T> list, T item, int offset)
```

# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](ayarlar-loglar-bolgeler-5.md) · [sonraki](ayarlar-loglar-bolgeler-7.md)

### Sunucu ayarları: yeni görünüm

- Üst çubuk (24 px): yol (`Ayarlar / Genel tetikleyiciler` veya `Ayarlar / Forge tetikleyicileri`), sağda katman ve kısayol simgeleri.
- Sol yarı: durum başlığı, ara (`Icons.SEARCH`) ve ekle (`Icons.ADD`) simgeleri, durum düzenleyicisi.
- Sağ yarı: tetikleyici listesi (üst yarı), açıklama ve değişken metni (alt yarı), altta düğme ile tetikleyici düzenleyici.
- Forge katmanında uyarı metni ve forge listesi görünür; sağ tık menüsü: ekle, olay listesinden ekle, seçileni kaldır.
- Düğmeler: ara (aranacak hedef: `~` sunucu, veya çevrimiçi oyuncu adı), ekle (yeni durum), katman (genel/forge), kısayollar (tetikleyici kısayol tuşları penceresi).

### Loglar: yeni görünüm

- Üst çubuk: başlık "Loglar", satır sayısı, sağda yenile simgesi.
- Sol: satır kartı (koyu).
- Sağ: "Seviyeler" kartı, genişlik 120 px.
- Alt: 34 px araç çubuğu. Arama kutusu solda, üç anahtar sağda.

### Bölgeler ve koşul modelleri: yeni görünüm

- Üst çubuk: yol (`Bölgeler / (x, y, z)` veya `Koşul modelleri / (N) (x, y, z)`) ve kenar çubuğu simgesi.
- Sol: liste sütunu (200 px), sağ tık yok. Liste boşsa "Bölge bloğu bulunamadı" yazar.
- Ortada: düzenleyici (bölge) veya blok ayarları + model listesi (koşul modeli).
- Koşul modeli: model kartı ortada; altta dönüşüm alanları (250x70).
- Boş durum yazıları: bir blok seçilmemişse "Düzenlemeye başlamak için listeden … seç" (`mappet.gui.region.info.select`, `mappet.gui.conditionModel.info.select`); koşul modeli seçili değilse "Model listesinden bir model seç ya da yenisini ekle" (`mappet.gui.conditionModel.info.no_model`).

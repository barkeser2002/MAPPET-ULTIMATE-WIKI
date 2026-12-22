# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](ayarlar-loglar-bolgeler-6.md) · [sonraki](ayarlar-loglar-bolgeler-8.md)

### Bölgeler ve koşul modelleri: yeni görünüm

- Üst çubuk: yol (`Bölgeler / (x, y, z)` veya `Koşul modelleri / (N) (x, y, z)`) ve kenar çubuğu simgesi.
- Sol: liste sütunu (200 px), sağ tık yok. Liste boşsa "Bölge bloğu bulunamadı" veya "Koşul modeli bloğu bulunamadı" yazar.
- Ortada: düzenleyici (bölge) veya blok ayarları + model listesi (koşul modeli).
- Koşul modeli: model kartı ortada; altta dönüşüm alanları (250x70).
- Boş durum yazıları: bir blok seçilmemişse "Düzenlemeye başlamak için listeden … seç" (`mappet.gui.region.info.select`, `mappet.gui.conditionModel.info.select`); koşul modeli seçili değilse "Model listesinden bir model seç ya da yenisini ekle" (`mappet.gui.conditionModel.info.no_model`).

### Ne zaman kaydeder

| Panel | Kayıt zamanı | Gönderilen |
|---|---|---|
| Sunucu ayarları | Panelden çıkınca (`disappear`) ve kapatınca (`close`) | Ayarlar (varsa) ve açık durumlar |
| Loglar | Kayıt yok (salt okuma) | — |
| Bölgeler | Başka bloğa geçerken (`fill`) ve kapatınca; yalnızca panel açıkken (`wasOpened`) | `PacketEditRegion` |
| Koşul modelleri | Başka bloğa geçerken ve kapatınca; yalnızca panel açıkken | `PacketEditConditionModel` |

### Klavye

| Tuş | Panel | İşlev |
|---|---|---|
| `N` | Bölgeler, Koşul modelleri | Kenar çubuğunu aç/kapat (`mappet.gui.panels.keys.toggle_sidebar`) |

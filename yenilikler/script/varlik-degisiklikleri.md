# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](varlik-degisiklikleri-2.md)

Bu bölüm, Aralık 2026'da varlık (`c.getSubject()` dahil), oyuncu ve NPC script API'sinde eklenen, değişen ya da düzeltilen metotları anlatır. Harita yapımcıları ve script yazanlar içindir.

- Yeni metotlar: 2 ses metodu ve 2 hotkey metodu. Ses ayrıntısı [ses çalma](ses-calma.md), [ses kontrolü](ses-kontrol.md) ve [ses hazırlama](ses-hazirlama.md) sayfalarında, hotkey ayrıntısı [Tuş bypass](tus-bypass.md) sayfasında.
- Değişen davranış: `executeCommand` artık komut engel filtresinden geçer. Eski NPC/oyuncu komut metotları bundan etkilenir.
- Düzeltmeler: AI devriye ve tekrarlayan komut (repeating command) artık aynı filtreyi kullanır. Hata raporlama, NPC durum paketleri ve büyük/küçük harf (locale) düzeltmeleri de bu değişikliklerin içindedir.

## Yeni ve değişen metotlar

### `playAudio(String audio, double distance, boolean loop, float volume, float pitch)` — `IScriptEntity` (varlık, NPC ve oyuncu)

- Yeni. Ses dosyasını varlığa bağlı çalar. `volume` 0–1, `pitch` 0.5–2 aralığındadır.
- Dönüş: oynatma tutamacı (`stopAudio` için) veya `null`. `null` döner: ses yüklenemezse ya da aynı anda 256 ses çalıyorsa (başlamayı bekleyenler de sayılır).
- Ayrıntı: [Script ile ses çalma](ses-calma.md).

### `playStaticAudio(String audio, boolean loop, float volume, float pitch)` — `IScriptPlayer` (oyuncu)

- Yeni. Mesafe sönümlemesi olmadan yalnızca bu oyuncuya çalar.
- Dönüş ve sınırlar `playAudio` ile aynıdır.
- Ayrıntı: [Script ile ses çalma](ses-calma.md).

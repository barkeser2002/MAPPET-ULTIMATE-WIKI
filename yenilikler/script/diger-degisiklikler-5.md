# Diğer script API değişiklikleri (Aralık 2026)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](diger-degisiklikler-4.md)

- `Script.start`: aynı kod (aynı String) bir kez güvenlik taramasından geçtiyse tekrar taranmaz. Geçemeyen kod her seferinde taranır.
- Hata raporlama: `ScriptServer` içindeki `printStackTrace` çağrıları `ScriptManager.reportError` ile değişti. Aynı hata iki kez sayılmaz (zincirdeki hata işaretlenir).
- Diğer yapılandırma anahtarları (bu bölümün dışında, kısaca):
  - `scripts.max_scheduled` (varsayılan 1024, aralık 0–1000000): zamanlanmış iş sınırı. `0` ise sınır yoktur.
  - `scripts.allow_require`: `require()` ile modül yükleme. Varsayılan `true`.
  - `scripts.disable_after_errors` (varsayılan 0, aralık 0–1000): bu sayıda hatadan sonra script'i kapatır. `0` kapalıdır.

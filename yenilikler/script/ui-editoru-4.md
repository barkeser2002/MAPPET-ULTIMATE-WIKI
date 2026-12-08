# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](ui-editoru-3.md) · [sonraki](ui-editoru-5.md)

- Bileşen tipi adı `CommonProxy.getUiComponents().getType(component)` ile alınır; düzen kapsayıcıları için `column(margin, padding)`, `row(...)`, `grid(...)`, `layout()` çağrısı üretilir.

## İçe aktarma (UIScriptImporter)

- Giriş: `UIScriptImporter.importScript(String source)` → `UIScriptImporter.ImportResult`.
- `ImportResult` alanları: `screen` (`UIScreen`), `warnings` (`List<String>`, insan okunur cümle), `notes` (`List<UIImportNote>`, çevrilebilir anahtar).
- `mappet.createUI()` çağrısı yoksa `MissingUIException` (`IllegalArgumentException` alt sınıfı) fırlatılır. Mesaj: `mappet.createUI() bulunamadi.`
- Akış: fonksiyonlar çıkarılır (`extractFunctions`), UI fonksiyonu bulunur ve ayrıştırılır (`parseUIFunction`), sonra handler fonksiyonu `last === "id"` dallarına bölünmeye çalışılır (`parseHandlerFunction`).
- Dışa aktarılan biçimi geri okur. Biçim dışı ifadeler atlanır ve her atlama bir `unsupported` notu üretir.
- Yalnız tanınan `last === "..."` dallarını handler'a bağlar. Karmaşık dallar bölünemezse `handler_not_split` notu çıkar.

### UIImportNote (çeviri anahtarları)

| Sabit | Anahtar | Anlamı | Argümanlar |
|---|---|---|---|
| `HANDLER_MISSING` | `handler_missing` | mappet.createUI()'de adı geçen handler fonksiyonu scriptte yok | fonksiyon adı |
| `HANDLER_NOT_SPLIT` | `handler_not_split` | handler fonksiyonu bileşen handler'larına ayrılamadı | yok |
| `HANDLER_GLOBAL` | `handler_global` | handler kısayol tuşu ya da sağ tık menüsü kullanıyor; kimliği olan her bileşene bağlandı | yok |
| `UNSUPPORTED` | `unsupported` | bir ifade atlandı | yer, ifade |

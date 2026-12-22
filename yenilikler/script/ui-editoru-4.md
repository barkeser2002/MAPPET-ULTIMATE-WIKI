# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](ui-editoru-3.md) · [sonraki](ui-editoru-5.md)

## Dışa aktarma (UIScriptExporter)

- Giriş: `UIScriptExporter.export(UIScreen screen)` → `String`. Public constructor `UIScriptExporter(UIScreen)` da var; asıl iş `generate()` içinde.
- Üretilen script biçimi: `function main(c) { ... }` ve ondan sonra ayrı bir `function uiHandler(c) { ... }`.
- Başlık yorumu şunları içerir: kullanım notu (`component.bind("name", "component_id")` ve `${name}`) ve varsa kütüphane listesi (`// Libraries: ...`).
- `main` içinde sırayla: `mappet.createUI(c, "uiHandler")`, sonra ekran ayarları (`ui.background()`, `ui.closable(false)`, `ui.paused(true)`, `ui.transition(...)`), yer tutucular (`ui.bind(...)`), tepkisel kurallar (`ui.bindProp(...)`), bileşen ağacı, ve en sonda `c.getSubject().openUI(ui)`. Her ayar yalnız değeri varsayılandan farklıysa yazılır.
- `uiHandler(c)` içinde: `var uiContext = c.getSubject().getUIContext();`, kapanış kontrolü (`uiContext.isClosed()`, varsa `onClose` kodu ve tetikleyici yorumu), sonra `var last = uiContext.getLast();` ve bileşen başına `if (last === "id") { ... }` / `else if` zinciri. Yalnız kimliği olan ve işleyicisi ya da tetikleyicisi olan bileşenler için blok yazılır.
- Hiç işleyici yoksa `// Add handlers here.` yorumu yazılır.

- Bileşen tipi adı `CommonProxy.getUiComponents().getType(component)` ile alınır; düzen kapsayıcıları için `column(margin, padding)`, `row(...)`, `grid(...)`, `layout()` çağrısı üretilir.

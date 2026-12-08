# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](tetikleyici-kosul-editorleri-3.md) · [sonraki](tetikleyici-kosul-editorleri-5.md)

## Blokların davranışı (Aralık değişiklikleri dahil)

### `script` — `ScriptTriggerBlock`

| Alan | Açıklama |
|---|---|
| `string` | Script dosyası (`DataTriggerBlock` / `StringTriggerBlock` üzerinden). Boşsa dosya çalışmaz |
| `function` | Çağrılacak fonksiyon adı. Boşsa; panel ipucu "varsayılan fonksiyon adı: main" der |
| `inline` (`Inline`) | Açıksa `code` alanı çalışır, dosya alanı gizlenir |
| `code` (`Code`) | Satır içi JavaScript |
| `customData` | `DataTriggerBlock`'tan gelir; `DataContext`'e aktarılır |

Çalışma sırası (`trigger(DataContext)`):

1. `ScriptErrorTracker.clearReported()` ile hata izleyicisi temizlenir.
2. `inline` ise `code` önce `MappetScriptGuard.scan(code)` taramasından geçer. Zararlı imza bulunursa satır içi kod çalıştırılmaz ve hata loglanır. Sonra `Mappet.scripts.eval(..., code, context)` çağrılır. Hata `reportError("(inline-trigger)", "", e)` ile raporlanır.
3. `string` doluysa `Mappet.scripts.execute(string, function.trim(), data)` çağrılır. `data`, `apply(context)` ile hazırlanır. Script `data.isCanceled()` ile iptal ederse bağlam da iptal edilir (`context.cancel(...)`).
4. Dosya ya da satır içi kod hatası `Mappet.scripts.reportError(...)` ile raporlanır (eski sürümdeki `printStackTrace` / `logger.error` yerine).

Satır içi kodda `c` olay nesnesi olarak tanımlıdır (`IScriptEvent`); panel, düzenleyiciye bu tamamlamayı `completion(Collections.singletonMap("c", "IScriptEvent"))` ile verir. Dosya modunda script `function main(c) { ... }` biçimindedir (fonksiyon adı boşsa ya da `main` ise), `c` olay nesnesidir.

Satır içi kod düzenleyicisinde sağ tık menüsü `GuiScriptPanel.createScriptContextMenu(mc, code)` ile gelir.

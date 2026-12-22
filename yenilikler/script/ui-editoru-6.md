# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](ui-editoru-5.md) · [sonraki](ui-editoru-7.md)

## Geri alma geçmişi

- Her değişiklik `finishMutation()` ile geçmişe yazılır. Önceki durum ile sonraki durum aynı değilse eklenir.
- En fazla 100 kayıt tutulur (`MAX_HISTORY = 100`); fazlası en eskiden atılır.
- Yeni değişiklik yapılınca yinele geçmişi temizlenir.
- Geçmiş durumu: ekran verisi (NBT kopyası), seçili yol, seçili yer tutucu ve tepkisel kural, denetçi sekmesi.
- Ekran değişince geçmiş temizlenir (`fill()`).
- Klavyede Geri al/Yinele kısayolu yok: `GuiUIPanel` içinde Ctrl+Z / Ctrl+Y tuşu kaydı bulunmadı, yalnız araç çubuğu düğmeleri var.

## Script API

Dışa aktarılan scriptte kullanılan çağrılar (`UIScriptExporter` içinde üretilir):

### `mappet.createUI(c, "uiHandler")` — global `mappet`

Ekranı oluşturur. İlk argüman olay (`c`), ikinci argüman aynı scriptteki işleyici fonksiyonun adı. Dönüş: arayüz kurucusu (`IMappetUIBuilder`). İşleyici başka scriptteyse `mappet.createUI("script", "fonksiyon")` biçimi kullanılır.

```js
function main(c) {
    var ui = mappet.createUI(c, "uiHandler");
    ui.background();
    ui.closable(false);
    ui.paused(true);
    // bileşenler ...
    c.getSubject().openUI(ui);
}
```

### `c.getSubject().getUIContext()` — `IScriptPlayer` (subject)

İşleyici içinde açık arayüzün bağlamını verir. Yoksa `null` döner; dışa aktarılan kod bu durumda `return` eder.

### `uiContext.getLast()` / `uiContext.isClosed()` — `IMappetUIContext`

`getLast()`: son tıklanan/tetiklenen bileşen kimliği. `isClosed()`: ekran kapandı mı. Dışa aktarılan `uiHandler` bu iki çağrıyla dallanır.

Not: `uiContext` tipi `GuiUIPanel` içinde JS tamamlama için `IMappetUIContext` olarak tanımlı; `c` için `IScriptEvent`.

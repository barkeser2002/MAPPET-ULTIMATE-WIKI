# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](ui-bildirim-kaydirma-2.md) · [sonraki](ui-bildirim-kaydirma-4.md)

```js
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var column = ui.column(4, 10);

    column.getCurrent().scroll().id("log").rxy(0.5, 0.5).wh(200, 120).anchor(0.5);
    column.text("").id("lines");
    ui.button("Satır ekle").id("add").rx(0.5).ry(0.5, 70).wh(100, 20).anchorX(0.5);

    c.getSubject().getStates().setString("log", "");
    c.getSubject().getStates().setNumber("log_count", 0);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var states = c.getSubject().getStates();
    var count = states.add("log_count", 1);
    var log = states.getString("log") + "Satır " + count + "\n";

    states.setString("log", log);
    uiContext.get("lines").label(log);
    uiContext.get("log").scrollToEnd();
}
```

### `scrollTo(int index)` — `UIStringListComponent`

- `index`: öğe indeksi (`0` ilk öğe). Negatif değer `0` olur.
- Listeyi, o öğe en üstte olacak şekilde kaydırır (liste sınırı kadar). Öğeyi **seçmez**; seçim için `selected(int)`.
- Dönüş: `UIStringListComponent`.

### `scrollToEnd()` — `UIStringListComponent`

- Listenin son öğesine kaydırır. `values(...)` ile yeni öğe eklendikten sonra kullanılır.
- Dönüş: `UIStringListComponent`.

```js
uiContext.get("log").values(lines).scrollToEnd();
uiContext.get("strings").scrollTo(0);
```

## Ayarlar ve komutlar

Bu özellik için ayar veya komut yoktur. Bildirim süresi ve sayısı kod sabitleridir:

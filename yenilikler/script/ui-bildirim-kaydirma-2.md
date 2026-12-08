# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](ui-bildirim-kaydirma.md) · [sonraki](ui-bildirim-kaydirma-3.md)

### `notify(String text, int color, int duration)` — `IMappetUIContext`

- `duration`: milisaniye. `1000` = 1 saniye. Aralık **500 – 30000** ms'ye sıkıştırılır (`UIToastQueue.MIN_DURATION` / `MAX_DURATION`). `0` veya negatif değer varsayılan 3000 ms olur.

```js
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var button = ui.button("Forge").id("forge");

    button.rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();

    if (uiContext.getLast() === "forge")
    {
        uiContext.notify("Kılıç hazır!", 0x55ff55);
        uiContext.notify("Demir yetersiz", 0xff5555, 6000);
    }
}
```

### `get(String id)` — `IMappetUIContext` → `UIComponent`

- Bileşeni ID ile döner, yoksa `null`. Dönen nesne `UIComponent` tipindedir; `scrollTo` / `scrollToEnd` yalnızca kaydırılabilir kolon ve metin listesinde vardır (bkz. aşağı).

### `scrollTo(int offset)` — `UILayoutComponent`

- `offset`: piksel cinsinden ofset, üstten (`horizontal()` açıksa soldan). Negatif değer en başa (`UIScrollTarget.offset`), çok büyük değer en sona gider (istemci tarafı alanı sınırlar).
- Yalnızca `scroll()` açık layout'ta etkilidir. `scroll()` kapalıysa sessizce hiçbir şey yapmaz.
- Dönüş: `UILayoutComponent` (zincirlenebilir).

### `scrollToEnd()` — `UILayoutComponent`

- Alanı sona kaydırır: dikey modda alt, `horizontal()` açıksa sağ kenar. `scroll()` açık olmalıdır.
- Dönüş: `UILayoutComponent`.

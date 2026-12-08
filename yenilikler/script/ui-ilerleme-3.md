# İlerleme çubuğu (progress bar) bileşeni

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](ui-ilerleme-2.md) · [sonraki](ui-ilerleme-4.md)

### `hasBackground(boolean hasBackground)` — `UILabelBaseComponent`

- `true` (varsayılan): boş kısım çizilir. `false`: boş kısım çizilmez, yalnız dolu kısım görünür.
- Dönüş: `UILabelBaseComponent`.

### Ortak UI metotları (`UIComponent`)

`id(String)`, `rxy(float, float)`, `rx`, `ry`, `xy(int, int)`, `wh(int, int)`, `rwh`, `anchor(float)`, `anchorX`, `anchorY`, `tooltip(String)`, `visible(boolean)`, `enabled(boolean)`, `margin(int)`, `animate(...)` ve benzerleri çubukta da çalışır. Hepsi `UIComponent` döndürür; `id` döndürdüğü için sonraki zincir `UIComponent` tipindedir, ama çalışma zamanında çubuğun gerçek metotları da çağrılabilir.

## Tam örnek (`player.openUI`)

Oyuncu bir düğmeye her bastığında çubuk %25 artar. Kapatmak için `ESC` tuşu da çalışır (UI kapanabilir durumdadır).

```js
// ui.js  (openUI'yi çağıran script)
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var bar = ui.progress(0.25).id("bar").label("25%");
    var button = ui.button("Doldur").id("more");

    bar.rxy(0.5, 0.5).wh(160, 12).anchor(0.5);
    bar.barColor(0x44cc44);
    button.rx(0.5).ry(0.5, 20).wh(80, 20).anchorX(0.5);

    c.getSubject().openUI(ui);
}

// handler (aynı script içinde, adı "handler")
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();

    if (uiContext.getLast() === "more")
    {
        var bar = uiContext.get("bar");
        var value = Math.min(1, bar.value + 0.25);

        bar.value(value).label(Math.round(value * 100) + "%");
    }
}
```

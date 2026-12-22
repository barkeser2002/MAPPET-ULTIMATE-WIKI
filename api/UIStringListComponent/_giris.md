# UIStringListComponent — giriş

[← UIStringListComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Tıklanarak seçilen metin listesi. Değeri seçilen yazıdır; `id.index` anahtarında sırası bulunur.

Nasıl alınır: `ui.stringList(["Bir", "İki"])`

```javascript
function main(c)
{
    var s = c.getSubject();
    var ui = mappet.createUI(c, "handler").background();
    var strings = ui.stringList(["Apple", "Orange", "Pineapple", "Avocado"]).id("strings").tooltip("Pick a fruit...");
    var label = ui.label("...").id("fruit").visible(false);

    strings.background(0x88000000).rxy(0.5, 0.5).wh(100, 240).anchor(0.5);
    label.rx(0.5).ry(0.5, -160).anchor(0.5, 0.5);
    label.background(0x88000000).labelAnchor(0.5, 0.5);
    s.openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "strings")
    {
        uiContext.get("fruit").label(data.getString("strings")).visible(true);
    }
}
```

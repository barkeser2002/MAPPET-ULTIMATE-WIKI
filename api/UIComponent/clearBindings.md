# UIComponent.clearBindings

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent clearBindings()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bu bileşene `bind` ile eklenmiş bütün yer tutucu bağlarını siler. `ui.bind(...)` ile ekranın tamamına verilen bağlara dokunmaz.

Bağ kalmayınca `${ad}`, kimliği `ad` olan bileşenin değerini gösterir. Tek bir bağı silmek için `bind("ad", "")` yeterlidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();
    var selam = ui.label("Merhaba ${ad}!").id("selam").xy(20, 50).wh(160, 20).bind("ad", "eski");

    ui.textbox("Steve").id("yeni").xy(20, 20).wh(120, 20);
    selam.clearBindings().bind("ad", "yeni");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-3.md)

# UIComponent.bind

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent bind(String placeholder, String target)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yazıdaki `${ad}` yer tutucusunu başka bir bileşenin değerine bağlar. Değer değişince yazı istemcide kendiliğinden güncellenir.

Yazısı güncellenecek bileşenin de `id` değeri olmalıdır.

Değer yalnızca o bileşen değiştiği anda bilinir: başka bir girdi değişince ya da handler bir bileşeni güncelleyince `${id}` boş sayılır. Birden çok girdi varsa handler'da `ctx.get(id).label(...)` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.textbox("Steve").id("ad").xy(20, 20).wh(120, 20);
    ui.label("Merhaba ${oyuncu}!").id("selam").xy(20, 50).wh(160, 20).bind("oyuncu", "ad");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-3.md)

# IMappetUIBuilder.bindProp

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder bindProp(String target, String property, String template)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bir bileşenin özelliğini başka bileşenlerin değerine bağlar; değer değişince özellik istemcide kendiliğinden güncellenir.

- `target`: değişecek bileşenin `id` değeri
- `property`: özellik adı: `label`, `tooltip`, `visible`, `enabled`
- `template`: içinde `${id}` geçen metin

Değer yalnızca o bileşen değiştiği anda bilinir: başka bir girdi değişince ya da handler bir bileşeni güncelleyince `${id}` boş sayılır. Birden çok girdi varsa handler'da `ctx.get(id).visible(...)` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.toggle("Ayrıntıyı göster").id("ayrinti").xy(20, 20).wh(140, 14);
    ui.label("Ayrıntı burada").id("yazi").xy(20, 40).wh(140, 20);
    ui.bindProp("yazi", "visible", "${ayrinti}");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-3.md)

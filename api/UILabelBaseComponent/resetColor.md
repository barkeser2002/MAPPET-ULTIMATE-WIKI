# UILabelBaseComponent.resetColor

[← UILabelBaseComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelBaseComponent resetColor()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Daha önce verilen yazı rengini siler. Yalnızca ekran açılmadan önce etkilidir; açık ekranda olağan renge dönmek için `color(0xffffff)` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var durum = ui.label("Durum").color(0xff5555).xy(20, 20).wh(100, 20);

    if (c.getSubject().getHp() > 10) durum.resetColor();
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-5.md)

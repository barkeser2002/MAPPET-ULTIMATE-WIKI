# IMappetUIBuilder.layout

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder layout()
```

Öğeleri kendi dizmeyen boş kutu ekler. İçindekiler kutuya göre konumlanır; kutuyu taşıyınca hepsi taşınır, gizleyince hepsi gizlenir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var pencere = ui.layout();

    pencere.getCurrent().id("pencere").rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    pencere.graphics().rwh(1, 1).rect(0xcc000000).rwh(1, 1);
    pencere.label("Başlık").xy(10, 8).wh(180, 12);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md)

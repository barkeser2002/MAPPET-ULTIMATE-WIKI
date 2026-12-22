# IMappetUIBuilder.row

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder row(int margin)
IMappetUIBuilder row(int margin, int padding)
```

Yatay dizen kutu ekler ve kutunun kurucusunu döndürür. Genişlik verilmeyen öğeler boş alanı eşit paylaşır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var satir = ui.row(5);

    satir.getCurrent().rxy(0.5, 0.5).wh(200, 20).anchor(0.5);
    satir.button("Evet").id("evet");
    satir.button("Hayır").id("hayir");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md)

# IMappetUIBuilder.grid

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder grid(int margin)
IMappetUIBuilder grid(int margin, int padding)
```

Izgara dizen kutu ekler. Bir satırdaki öğe sayısı `getCurrent().items(n)`, sabit öğe genişliği `getCurrent().width(n)` ile seçilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var izgara = ui.grid(4);

    izgara.getCurrent().items(3).rxy(0.5, 0.5).w(160).anchor(0.5);

    for (var i = 0; i < 9; i++) izgara.button(String(i + 1)).id("tus" + i).h(20);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md)

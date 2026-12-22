# IMappetUIBuilder.column

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder column(int margin)
IMappetUIBuilder column(int margin, int padding)
```

Dikey dizen kutu ekler ve kutunun kurucusunu döndürür; bileşenleri dönen kurucuya ekle. `margin` öğe arası boşluk, `padding` iç kenardır. Her öğeye `h` ver; verilmezse boyu 0 olur (`text` hariç).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(4, 8);

    kutu.getCurrent().scroll().rxy(0.5, 0.5).wh(180, 120).anchor(0.5);

    for (var i = 1; i <= 10; i++) kutu.button("Seçenek " + i).id("sec" + i).h(20);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md)

# UILayoutComponent.horizontal

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent horizontal()
```

Kaydırmayı yatay yapar; `scroll()` ile birlikte kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.layout();

    kutu.getCurrent().scroll().horizontal().scrollSize(500).rxy(0.5, 0.5).wh(200, 40).anchor(0.5);

    for (var i = 0; i < 6; i++) kutu.button("Sekme " + (i + 1)).id("s" + i).xy(i * 82, 5).wh(78, 20);
    c.getSubject().openUI(ui);
}
```

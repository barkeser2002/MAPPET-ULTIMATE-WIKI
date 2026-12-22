# UILayoutComponent.width

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent width(int width)
```

`grid` kutusunda öğe genişliğini piksel olarak sabitler; satıra sığan kadar öğe konur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var izgara = ui.grid(4);

    izgara.getCurrent().width(50).rxy(0.5, 0.5).w(180).anchor(0.5);

    for (var i = 1; i <= 8; i++) izgara.button(String(i)).id("t" + i).h(20);
    c.getSubject().openUI(ui);
}
```

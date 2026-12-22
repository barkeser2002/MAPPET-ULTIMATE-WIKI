# UIComponent.marginRight

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent marginRight(int margin)
```

Sağa boşluk verir; sonraki öğeyi iter. Yalnızca `row` içinde etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var satir = ui.row(0);

    satir.getCurrent().rxy(0.5, 0.5).w(150).anchor(0.5);
    satir.button("Bir").id("bir").wh(50, 20).marginRight(20);
    satir.button("İki").id("iki").wh(50, 20);
    c.getSubject().openUI(ui);
}
```

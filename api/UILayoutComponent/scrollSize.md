# UILayoutComponent.scrollSize

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent scrollSize(int scrollSize)
```

Kaydırılabilir alanın boyunu piksel olarak elle ayarlar. Yalnızca `layout()` kutusunda gerekir; `horizontal()` açıksa genişliktir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.layout();

    kutu.getCurrent().scroll().scrollSize(400).rxy(0.5, 0.5).wh(160, 100).anchor(0.5);
    kutu.label("En altta").xy(10, 380).wh(140, 12);
    c.getSubject().openUI(ui);
}
```

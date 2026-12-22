# IMappetUIBuilder.label

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelComponent label(String label)
```

Tek satırlık yazı ekler ([UILabelComponent](../UILabelComponent/index.md)). Renk kodu için `§` ya da `[` kullanılır. Köşeli parantezin kendisi için JavaScript metninde `\\[` yaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("[6Dükkân").rx(0.5).y(20).wh(120, 20).anchorX(0.5).labelAnchor(0.5);
    c.getSubject().openUI(ui);
}
```

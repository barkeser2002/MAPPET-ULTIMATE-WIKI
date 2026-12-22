# UILayoutComponent.scroll

[← UILayoutComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILayoutComponent scroll()
```

Kutuya kaydırma çubuğu ekler. `column` içinde içerik boyu kendiliğinden hesaplanır; `layout` için `scrollSize` da ver.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(4, 8);

    kutu.getCurrent().scroll().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    for (var i = 1; i <= 20; i++) kutu.label("Satır " + i).h(12);
    c.getSubject().openUI(ui);
}
```

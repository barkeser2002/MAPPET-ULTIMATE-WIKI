# UIButtonComponent.noBackground

[← UIButtonComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIButtonComponent noBackground()
```

Düğmenin arka planını kaldırır; yalnızca yazı görünür ve tıklanmaya devam eder. Yalnızca ekran açılmadan önce etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Bağlantı gibi").id("b").noBackground().rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

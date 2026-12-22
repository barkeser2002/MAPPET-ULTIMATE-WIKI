# UITextboxComponent.noBackground

[← UITextboxComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextboxComponent noBackground()
```

Kutunun arka planını kaldırır; kendi çiziminin üstüne oturtmak için kullanılır. Yalnızca ekran açılmadan önce etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.graphics().xy(20, 20).wh(140, 20).rect(0xff202030).rwh(1, 1);
    ui.textbox().id("ad").noBackground().xy(26, 26).wh(128, 12);
    c.getSubject().openUI(ui);
}
```

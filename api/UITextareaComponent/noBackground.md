# UITextareaComponent.noBackground

[← UITextareaComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextareaComponent noBackground()
```

Kutunun arka planını kaldırır; yalnızca yazı görünür. Yalnızca ekran açılmadan önce etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.textarea("Not defteri").id("not").noBackground().xy(20, 20).wh(200, 100);
    c.getSubject().openUI(ui);
}
```

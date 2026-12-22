# UITextboxComponent.maxLength

[← UITextboxComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextboxComponent maxLength(int maxLength)
```

Yazılabilecek en çok karakter sayısını ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.textbox().id("kod").maxLength(6).rxy(0.5, 0.5).wh(80, 20).anchor(0.5).tooltip("6 haneli kod");
    c.getSubject().openUI(ui);
}
```

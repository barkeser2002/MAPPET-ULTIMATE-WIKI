# IMappetUIBuilder.text

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextComponent text(String text)
```

Genişliğe göre satır kaydıran çok satırlı yazı ekler ([UITextComponent](../UITextComponent/index.md)). Yeni satır için `\n`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.text("Uzun açıklama burada.\n\nİkinci paragraf.").xy(20, 20).wh(200, 80);
    c.getSubject().openUI(ui);
}
```

# IMappetUIContext.getHotkey

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getHotkey()
```

Son basılan kısayolun `action` değerini döndürür; kısayola basılmadıysa boş metin. Kısayol `keybind` ile tanımlanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    // 57: boşluk tuşu
    ui.getCurrent().keybind(57, "devam", "Devam et");
    ui.label("Boşluğa bas").rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getHotkey()) === "devam") c.getSubject().closeUI();
}
```

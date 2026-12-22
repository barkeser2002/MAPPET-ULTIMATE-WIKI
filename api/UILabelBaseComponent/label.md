# UILabelBaseComponent.label

[← UILabelBaseComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelBaseComponent label(String label)
```

Yazıyı değiştirir. `textbox` ve `textarea` bileşenlerinde kutunun içindeki değeri değiştirir.

Handler'da değiştirilen değer `getData()` içine yazılmaz; oyuncu bileşeni değiştirene kadar orada eski değer okunur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Tıkla").id("d").rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("d").label("Tıklandı!");
}
```

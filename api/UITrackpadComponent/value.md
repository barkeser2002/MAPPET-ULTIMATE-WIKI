# UITrackpadComponent.value

[← UITrackpadComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITrackpadComponent value(double value)
```

Kutudaki sayıyı değiştirir.

Handler'da değiştirilen değer `getData()` içine yazılmaz; oyuncu bileşeni değiştirene kadar orada eski değer okunur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.trackpad(5).id("n").xy(20, 20).wh(100, 20);
    ui.button("Sıfırla").id("sifirla").xy(20, 45).wh(100, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "sifirla") ctx.get("n").value(0);
}
```

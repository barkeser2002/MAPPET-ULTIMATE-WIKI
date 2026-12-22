# UIToggleComponent.state

[← UIToggleComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIToggleComponent state(boolean state)
```

Kutuyu açık ya da kapalı yapar.

Handler'da değiştirilen değer `getData()` içine yazılmaz; oyuncu bileşeni değiştirene kadar orada eski değer okunur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.toggle("Uçuş").id("ucus").state(true).xy(20, 20).wh(100, 14);
    ui.button("Sıfırla").id("sifirla").xy(20, 40).wh(80, 20);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "sifirla") ctx.get("ucus").state(false);
}
```

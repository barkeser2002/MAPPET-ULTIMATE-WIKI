# IMappetUIContext — giriş

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Açık arayüzün bağlamı: hangi bileşen değişti, değeri ne ve ekranda ne güncellenecek.

Nasıl alınır: `c.getSubject().getUIContext()` (arayüzün handler fonksiyonunda)

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var button = ui.button("Push me").id("button");

    // Place a button in the middle of the screen
    button.rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();

    // Do something with UI context...
}
```

# UISoundComponent.sound

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent sound(String sound)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Çalınacak oyun sesini değiştirir; ses çalıyorsa yenisi başlar. Ad küçük harfli olmalı ve boşluk içermemelidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.sound("minecraft:music.menu").id("muzik");
    ui.button("Değiştir").id("d").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "d") ctx.get("muzik").sound("minecraft:music.creative");
}
```

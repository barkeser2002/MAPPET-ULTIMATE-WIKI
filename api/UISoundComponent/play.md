# UISoundComponent.play

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent play()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesi baştan çalar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.sound("minecraft:ui.button.click").id("tik").stop(); // açılışta çalma
    ui.button("Bas").id("bas").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "bas") ctx.get("tik").play();
}
```

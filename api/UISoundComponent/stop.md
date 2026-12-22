# UISoundComponent.stop

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent stop()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sesi durdurur. Ekran kurulurken çağrılırsa ses, `play()` çağrılana kadar başlamaz.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.sound("minecraft:music.menu").id("muzik").loop(true);
    ui.button("Sustur").id("sus").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "sus") ctx.get("muzik").stop();
}
```

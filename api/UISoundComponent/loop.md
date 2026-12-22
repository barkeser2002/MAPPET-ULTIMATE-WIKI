# UISoundComponent.loop

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent loop(boolean loop)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses bitince baştan başlayıp başlamayacağını seçer.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.sound("minecraft:music.menu").id("muzik").loop(true);
    c.getSubject().openUI(ui);
}
```

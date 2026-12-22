# UISoundComponent.pitch

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent pitch(float pitch)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Perdeyi ayarlar: 0.5 kalın ve yavaş, 2 ince ve hızlı.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.sound("minecraft:entity.player.levelup").pitch(1.5);
    c.getSubject().openUI(ui);
}
```

# UISoundComponent.volume

[← UISoundComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent volume(float volume)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ses düzeyini ayarlar: 0 sessiz, 1 tam.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.sound("minecraft:music.menu").id("muzik").volume(0.4);
    c.getSubject().openUI(ui);
}
```

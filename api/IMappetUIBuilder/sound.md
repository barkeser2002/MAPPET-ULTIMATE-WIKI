# IMappetUIBuilder.sound

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UISoundComponent sound(String sound)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekran açıkken çalan görünmez ses bileşeni ekler ([UISoundComponent](../UISoundComponent/index.md)). Ekran kapanınca ses durur.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.sound("minecraft:music.menu").id("muzik").volume(0.5).loop(true).category("music");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: arayüz sesi](../../yenilikler/script/ui-ses.md)

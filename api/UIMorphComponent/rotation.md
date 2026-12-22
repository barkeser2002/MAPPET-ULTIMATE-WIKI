# UIMorphComponent.rotation

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent rotation(float pitch, float yaw)
```

Kameranın açısını derece olarak ayarlar: `pitch` dikey, `yaw` yatay.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var morph = mappet.createMorph('{Name:"blockbuster.fred"}');

    ui.morph(morph).rotation(-10, 30).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

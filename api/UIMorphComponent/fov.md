# UIMorphComponent.fov

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent fov(float fov)
```

Kameranın görüş açısını ayarlar (olağan: 70). Küçük değer daha düz, büyük değer daha derin görünür.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var morph = mappet.createMorph('{Name:"blockbuster.fred"}');

    ui.morph(morph).fov(40).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

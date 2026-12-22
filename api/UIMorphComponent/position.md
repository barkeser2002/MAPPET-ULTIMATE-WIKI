# UIMorphComponent.position

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent position(float x, float y, float z)
```

Kameranın çevresinde döndüğü noktayı ayarlar (olağan: 0, 1, 0). Yüze odaklanmak için Y değerini artır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var morph = mappet.createMorph('{Name:"blockbuster.fred"}');

    ui.morph(morph).position(0, 1.6, 0).distance(1.2).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

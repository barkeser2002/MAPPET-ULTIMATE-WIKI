# UIMorphComponent.distance

[← UIMorphComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIMorphComponent distance(float distance)
```

Kameranın uzaklığını ayarlar (olağan: 2). Küçük değer yaklaştırır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var morph = mappet.createMorph('{Name:"blockbuster.fred"}');

    ui.morph(morph).distance(3).rxy(0.5, 0.5).wh(120, 160).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

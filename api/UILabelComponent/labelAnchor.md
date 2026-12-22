# UILabelComponent.labelAnchor

[← UILabelComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelComponent labelAnchor(float anchor)
UILabelComponent labelAnchor(float anchorX, float anchorY)
```

Yazının bileşen kutusu içindeki yerini seçer: 0 sol/üst, 0.5 orta, 1 sağ/alt. Tek sayı iki eksene birden uygulanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Sağa yaslı").labelAnchor(1, 0.5).background(0x88000000).xy(20, 20).wh(160, 20);
    c.getSubject().openUI(ui);
}
```

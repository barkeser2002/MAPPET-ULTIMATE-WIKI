# UILabelComponent.background

[← UILabelComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelComponent background(int background)
```

Yazının arkasına renk koyar (`0xAARRGGBB`).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Bölge: Kale").background(0x88000000).rx(0.5).y(10).wh(120, 16).anchorX(0.5).labelAnchor(0.5);
    c.getSubject().openUI(ui);
}
```

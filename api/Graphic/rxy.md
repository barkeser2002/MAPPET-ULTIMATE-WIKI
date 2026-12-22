# Graphic.rxy

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rxy(float x, float y)
```

X ve Y konumunu oranla birlikte ayarlar. Tam ortalamak için `rxy(0.5, 0.5).anchor(0.5, 0.5)`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).rxy(0.5, 0.5).wh(80, 20).anchor(0.5, 0.5);
    c.getSubject().openUI(ui);
}
```

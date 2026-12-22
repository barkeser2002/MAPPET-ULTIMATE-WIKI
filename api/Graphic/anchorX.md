# Graphic.anchorX

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic anchorX(float x)
```

Hizalama noktasını yalnızca yatayda ayarlar: 0 sol, 0.5 orta, 1 sağ.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).rx(0.5).y(10).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}
```

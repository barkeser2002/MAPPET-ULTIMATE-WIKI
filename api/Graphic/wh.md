# Graphic.wh

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic wh(int w, int h)
```

Genişlik ve yüksekliği piksel olarak birlikte ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).xy(10, 10).wh(120, 20);
    c.getSubject().openUI(ui);
}
```

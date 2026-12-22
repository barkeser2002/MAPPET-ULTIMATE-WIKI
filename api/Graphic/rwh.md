# Graphic.rwh

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic rwh(float w, float h)
```

Genişlik ve yüksekliği çizim yüzeyinin boyutuna oranla birlikte ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).rxy(0.25, 0.25).rwh(0.5, 0.5);
    c.getSubject().openUI(ui);
}
```

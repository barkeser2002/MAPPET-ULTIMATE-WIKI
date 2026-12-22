# UIComponent.anchorY

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent anchorY(float anchor)
```

Hizalama noktasını yalnızca dikeyde ayarlar: 0 üst, 0.5 orta, 1 alt.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(10).ry(1).wh(80, 20).anchorY(1);
    c.getSubject().openUI(ui);
}
```

# UIComponent.ry

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent ry(float value)
UIComponent ry(float value, int offset)
```

Y konumunu üst bileşenin yüksekliğine oranla ayarlar: 0 üst, 0.5 orta, 1 alt. `offset` piksel olarak eklenir, eksi olabilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(10).ry(1, -30).wh(80, 20);
    c.getSubject().openUI(ui);
}
```

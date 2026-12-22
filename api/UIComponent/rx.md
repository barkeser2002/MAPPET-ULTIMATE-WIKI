# UIComponent.rx

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent rx(float value)
UIComponent rx(float value, int offset)
```

X konumunu üst bileşenin genişliğine oranla ayarlar: 0 sol, 0.5 orta, 1 sağ. `offset` piksel olarak eklenir, eksi olabilir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").rx(1, -90).y(10).wh(80, 20);
    c.getSubject().openUI(ui);
}
```

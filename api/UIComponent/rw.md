# UIComponent.rw

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent rw(float value)
UIComponent rw(float value, int offset)
```

Genişliği üst bileşenin genişliğine oranla ayarlar (1 tamamı). `offset` piksel olarak eklenir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(10).y(10).rw(1, -20).h(20);
    c.getSubject().openUI(ui);
}
```

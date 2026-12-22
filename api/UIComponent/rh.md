# UIComponent.rh

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent rh(float value)
UIComponent rh(float value, int offset)
```

Yüksekliği üst bileşenin yüksekliğine oranla ayarlar (1 tamamı). `offset` piksel olarak eklenir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(10).y(10).w(80).rh(1, -20);
    c.getSubject().openUI(ui);
}
```

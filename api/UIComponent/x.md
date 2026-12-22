# UIComponent.x

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent x(int value)
```

Sol kenarın üst bileşene göre yerini piksel olarak ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(20).y(10).wh(80, 20);
    c.getSubject().openUI(ui);
}
```

# UIComponent.y

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent y(int value)
```

Üst kenarın üst bileşene göre yerini piksel olarak ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").x(10).y(30).wh(80, 20);
    c.getSubject().openUI(ui);
}
```

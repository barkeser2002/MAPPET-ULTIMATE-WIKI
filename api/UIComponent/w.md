# UIComponent.w

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent w(int value)
```

Genişliği piksel olarak ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").xy(10, 10).w(120).h(20);
    c.getSubject().openUI(ui);
}
```

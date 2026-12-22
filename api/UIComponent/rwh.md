# UIComponent.rwh

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent rwh(float w, float h)
```

Genişlik ve yüksekliği üst bileşenin boyutuna oranla birlikte ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").rxy(0.25, 0.25).rwh(0.5, 0.5);
    c.getSubject().openUI(ui);
}
```

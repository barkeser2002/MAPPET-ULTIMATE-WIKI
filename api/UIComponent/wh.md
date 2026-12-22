# UIComponent.wh

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent wh(int w, int h)
```

Genişlik ve yüksekliği piksel olarak birlikte ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").xy(10, 10).wh(120, 20);
    c.getSubject().openUI(ui);
}
```

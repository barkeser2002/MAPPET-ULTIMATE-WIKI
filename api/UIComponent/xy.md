# UIComponent.xy

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent xy(int x, int y)
```

X ve Y konumunu üst bileşene göre piksel olarak birlikte ayarlar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").xy(20, 30).wh(80, 20);
    c.getSubject().openUI(ui);
}
```

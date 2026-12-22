# UIComponent.rxy

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent rxy(float x, float y)
```

X ve Y konumunu oranla birlikte ayarlar. Tam ortalamak için `rxy(0.5, 0.5).anchor(0.5)`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

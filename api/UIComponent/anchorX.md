# UIComponent.anchorX

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent anchorX(float anchor)
```

Hizalama noktasını yalnızca yatayda ayarlar: 0 sol, 0.5 orta, 1 sağ.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").rx(0.5).y(10).wh(80, 20).anchorX(0.5);
    c.getSubject().openUI(ui);
}
```

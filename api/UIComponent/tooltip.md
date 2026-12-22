# UIComponent.tooltip

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent tooltip(String tooltip)
UIComponent tooltip(String tooltip, int direction)
```

Fareyle üzerine gelince çıkan ipucunu ayarlar. `direction`: 0 alt, 1 üst, 2 sağ, 3 sol.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.icon("help").rxy(0.5, 0.5).wh(20, 20).anchor(0.5).tooltip("Yardım metni", 1);
    c.getSubject().openUI(ui);
}
```

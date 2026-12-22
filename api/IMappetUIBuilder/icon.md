# IMappetUIBuilder.icon

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIIconButtonComponent icon(String icon)
```

Simge düğmesi ekler ([UIIconButtonComponent](../UIIconButtonComponent/index.md)). Simge adı McLib simgelerinden biridir: `gear`, `close`, `more`, `remove`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.icon("gear").id("ayar").xy(10, 10).wh(20, 20).tooltip("Ayarlar");
    c.getSubject().openUI(ui);
}
```

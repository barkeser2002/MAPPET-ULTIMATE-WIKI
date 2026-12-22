# IMappetUIBuilder.create

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent create(String id)
```

Bileşeni kimliğiyle oluşturur. Başka modların eklediği bileşenler için gerekir; Mappet bileşenlerinde kendi yöntemlerini (`button`, `label`) kullan.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var ui = mappet.createUI().background();
    var label = ui.create("label").label("Welcome, [l" + c.getSubject().getName() + "[r!");

    label.rxy(0.5, 0.5).wh(100, 20).anchor(0.5);
    label.color(0x00ee22).background(0x88000000).labelAnchor(0.5);

    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [UIComponent](../UIComponent/index.md)

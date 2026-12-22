# UITextComponent.textAnchor

[← UITextComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UITextComponent textAnchor(float anchor)
```

Satırların yatay yerini seçer: 0 sol, 0.5 orta, 1 sağ. Yalnızca ekran açılmadan önce etkilidir.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.text("Ortalanmış\nuzun yazı").textAnchor(0.5).rxy(0.5, 0.5).wh(160, 60).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

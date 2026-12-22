# UIComponent.anchor

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent anchor(float anchor)
UIComponent anchor(float anchorX, float anchorY)
```

Bileşenin hangi noktasının verilen konuma oturacağını seçer: 0 sol/üst, 0.5 orta, 1 sağ/alt. Tek sayı iki eksene birden uygulanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Düğme").id("dugme").rxy(1, 1).wh(80, 20).anchor(1);
    c.getSubject().openUI(ui);
}
```

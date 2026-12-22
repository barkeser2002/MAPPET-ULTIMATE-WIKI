# IMappetUIBuilder.getCurrent

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent getCurrent()
```

Bu kurucunun bağlı olduğu bileşeni döndürür. Düzen kutularında kutunun kendisidir; konumu, boyutu ve `scroll()` onun üstünde ayarlanır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(4, 10);

    kutu.getCurrent().rxy(0.5, 0.5).w(160).anchor(0.5);
    kutu.button("Bir").id("bir").h(20);
    kutu.button("İki").id("iki").h(20);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Düzen kutuları](../../rehberler/arayuz/duzen-kutulari.md) · [UIComponent](../UIComponent/index.md)

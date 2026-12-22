# UIComponent.margin

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent margin(int margin)
```

Dört kenara boşluk verir. Yalnızca `column` ve `row` içinde etkilidir; `grid` boşlukları yok sayar. `column` içinde öğe daralmaz, sağa kayar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(2);

    kutu.getCurrent().rxy(0.5, 0.5).w(140).anchor(0.5);
    kutu.button("Bir").id("bir").h(20);
    kutu.button("İki").id("iki").h(20).margin(10);
    kutu.button("Üç").id("uc").h(20);
    c.getSubject().openUI(ui);
}
```

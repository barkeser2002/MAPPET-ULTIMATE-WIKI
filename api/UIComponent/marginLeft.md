# UIComponent.marginLeft

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent marginLeft(int margin)
```

Sola boşluk verir. Yalnızca `column` ve `row` içinde etkilidir; `grid` boşlukları yok sayar. `column` içinde öğe daralmaz, sağa kayar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(2);

    kutu.getCurrent().rxy(0.5, 0.5).w(140).anchor(0.5);
    kutu.button("Bir").id("bir").h(20);
    kutu.button("İki").id("iki").h(20).marginLeft(20);
    kutu.button("Üç").id("uc").h(20);
    c.getSubject().openUI(ui);
}
```

# UIComponent.marginBottom

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent marginBottom(int margin)
```

Alta boşluk verir. Yalnızca `column` ve `row` içinde etkilidir; `grid` boşlukları yok sayar.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var kutu = ui.column(2);

    kutu.getCurrent().rxy(0.5, 0.5).w(140).anchor(0.5);
    kutu.button("Bir").id("bir").h(20);
    kutu.button("İki").id("iki").h(20).marginBottom(20);
    kutu.button("Üç").id("uc").h(20);
    c.getSubject().openUI(ui);
}
```

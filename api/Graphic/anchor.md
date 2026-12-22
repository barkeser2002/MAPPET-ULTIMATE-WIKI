# Graphic.anchor

[← Graphic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Graphic anchor(float anchor)
Graphic anchor(float x, float y)
```

Çizimin hangi noktasının verilen konuma oturacağını seçer: 0 sol/üst, 0.5 orta, 1 sağ/alt. Tek sayı yalnızca yatayı değiştirir; iki eksen için iki sayı ver: `anchor(0.5, 0.5)`.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    var g = ui.graphics();

    g.rxy(0.5, 0.5).wh(200, 100).anchor(0.5);
    g.rect(0, 0, 200, 100, 0x88000000);
    g.rect(0xffff5555).rxy(1, 1).wh(80, 20).anchor(1, 1);
    c.getSubject().openUI(ui);
}
```

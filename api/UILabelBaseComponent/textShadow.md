# UILabelBaseComponent.textShadow

[← UILabelBaseComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UILabelBaseComponent textShadow(boolean shadow)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Yazı gölgesini açar ya da kapatır; rengi değiştirmez.

Yalnızca `color` ile renk verildiyse etkilidir ve `color`'dan sonra yazılmalıdır. Handler'da bunun yerine `color(renk, false)` kullan.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Gölgesiz").color(0xffffff).textShadow(false).xy(20, 20).wh(100, 20);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-5.md)

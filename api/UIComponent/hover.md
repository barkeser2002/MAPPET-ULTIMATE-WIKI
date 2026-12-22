# UIComponent.hover

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent hover(String animation)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Fare üzerindeyken oynayan animasyonu seçer. Şu an yalnızca `pulse` etkilidir. Etiket, metin, düğme, simge düğmesi ve açma kapama kutusunda, ekran açılmadan önce verilirse çalışır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.button("Üzerime gel").id("d").rxy(0.5, 0.5).wh(100, 20).anchor(0.5).hover("pulse");
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-5.md)

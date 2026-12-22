# UIComponent.animate

[← UIComponent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
UIComponent animate(String animation)
UIComponent animate(String animation, int duration)
UIComponent animate(String animation, int duration, int delay, boolean loop)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bileşen görünürken oynayan animasyonu seçer: `fade`, `slide_up`, `slide_down`, `slide_left`, `slide_right`, `zoom`, `pulse`, `typewriter`, `progress`.

`duration` ve `delay` milisaniyedir; `loop` doğruysa sürekli tekrarlanır.

Yalnızca etiket, metin, düğme, simge düğmesi ve açma kapama kutusunda, ekran açılmadan önce verilirse çalışır. `fade` seçeneği şu an görünür bir fark yaratmaz (kod incelemesi).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.label("Bölüm 1").rxy(0.5, 0.4).wh(160, 20).anchor(0.5).animate("slide_up", 800, 200, false);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: ilerleme çubuğu](../../yenilikler/script/ui-ilerleme-3.md)

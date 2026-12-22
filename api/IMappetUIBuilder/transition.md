# IMappetUIBuilder.transition

[← IMappetUIBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIBuilder transition(String type)
IMappetUIBuilder transition(String type, int duration)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Ekran açılırken oynayacak geçişi seçer: `fade`, `slide_up`, `slide_down`, `slide_left`, `slide_right` ya da `zoom`. `duration` milisaniyedir. `fade` seçeneği şu an görünür bir fark yaratmaz (kod incelemesi).

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI().background();

    ui.transition("slide_up", 300);
    ui.label("Kayan açılış").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}
```

Ayrıca bak: [Yeni sürüm: UI editörü](../../yenilikler/script/ui-editoru-3.md)

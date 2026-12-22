# IMappetUIContext.notify

[← IMappetUIContext](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void notify(String text)
void notify(String text, int color)
void notify(String text, int color, int duration)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Açık ekranın sağ üstünde kısa bildirim gösterir. Ekran kapalıysa bir şey olmaz; `sendToPlayer` gerekmez.

- `text`: en çok 256 karakter
- `color`: şerit rengi, `0xRRGGBB`
- `duration`: milisaniye, 500 ile 30000 arası (yoksa 3000)

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.button("Kaydet").id("kaydet").rxy(0.5, 0.5).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (String(ctx.getLast()) === "kaydet") ctx.notify("Kaydedildi", 0x55ff55, 2000);
}
```

Ayrıca bak: [Yeni sürüm: bildirim](../../yenilikler/script/ui-bildirim-kaydirma.md)

# FarawayDusmanUI.js — main() (satır 1)

[← FarawayDusmanUI.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();

    if (player == null || !player.isPlayer())
    {
        return;
    }

    var ui = mappet.createUI(c, "handler").background();

    ui.label("FarawayDusman ekle")
        .rx(0.5)
        .ry(0.5, -45)
        .wh(180, 20)
        .anchor(0.5)
        .labelAnchor(0.5);

    ui.textbox("", 32)
        .id("target")
        .rx(0.5)
        .ry(0.5, -15)
        .wh(180, 20)
        .anchor(0.5);

    ui.button("Ekle")
        .id("add")
        .rx(0.5)
        .ry(0.5, 15)
        .wh(80, 20)
        .anchor(0.5);

    player.openUI(ui);
}
```

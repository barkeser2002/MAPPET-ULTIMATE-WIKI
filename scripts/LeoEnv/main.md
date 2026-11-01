# LeoEnv.js — main() (satır 53)

[← LeoEnv.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();
    var states = oyuncu.getStates();
    states.setString("secili_slot", "-1");

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var kopyalaBtn = ui.button("Kopyala").id("kopyala");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(320, 280).anchor(0.5);
    click.rxy(0.5, 0.5).wh(320, 280).anchor(0.5);
    kopyalaBtn.rx(0.5, -50).ry(0.5, 110).wh(100, 24);
    cikis.rx(0.5, 138).ry(0.5, -137).wh(20, 20).tooltip("Kapat", 1);

    // ilk çizim
    panel.rect(0, 0, 320, 280, 0xff1e1e28);
    panel.rect(0, 0, 320, 30, 0xff262633);
    panel.rect(0, 29, 320, 1, 0xff3a3a4a);
    panel.text("Item Kopyalama", 160, 9, 0xfff0f0f8, 0.5, 0.0);
    panel.rect(10, 173, 300, 20, 0xff111118);
    panel.text("Bir item secin", 160, 178, 0xff9090a0, 0.5, 0.0);

    var inv = oyuncu.getInventory();
    for (var i = 0; i < 36; i++)
    {
        var col = i % 9;
        var row = Math.floor(i / 9);
        var x = 10 + col * 33;
        var y = 38 + row * 33;
        panel.rect(x - 1, y - 1, 28, 28, 0xff2a2a3a);
        panel.rect(x, y, 26, 26, 0xff1a1a24);
        var item = inv.getStack(i);
        if (item && !item.isEmpty())
        {
            panel.text(item.getItem().getId().split(":")[1].substring(0, 4), x + 13, y + 8, 0xffffffff, 0.5, 0.0);
            panel.text("x" + item.getCount(), x + 13, y + 17, 0xffffcc00, 0.5, 0.0);
        }
    }

    oyuncu.openUI(ui);
}
```

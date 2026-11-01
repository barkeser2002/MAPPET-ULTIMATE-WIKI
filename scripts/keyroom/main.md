# keyroom.js — main() (satır 36)

[← keyroom.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("girilen", "");
    states.setString("yanlis", "0");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var cikis = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(200, 310).anchor(0.5);
    click.rxy(0.5, 0.5).wh(200, 310).anchor(0.5);
    cikis.rx(0.5, 80).ry(0.5, -152).wh(20, 20).tooltip("Kapat", 1);

    panel.rect(0, 0, 200, 310, 0xff111118);
    panel.rect(0, 0, 200, 40, 0xff1e1e28);
    panel.rect(0, 39, 200, 1, 0xff3a3a4a);
    panel.text("KONSEY KAPISI", 100, 10, 0xff5aa9ff, 0.5, 0.0);
    panel.text("Sifre Giriniz", 100, 24, 0xff9090a0, 0.5, 0.0);
    panel.rect(20, 50, 160, 30, 0xff0a0a12);

    var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
    for (var i = 0; i < 12; i++)
    {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = 20 + col * 55;
        var y = 110 + row * 40;
        panel.rect(x, y, 45, 32, 0xff262633);
        panel.rect(x+1, y+1, 43, 30, 0xff2e2e3e);
        panel.text(tuslar[i], x + 22, y + 10, 0xfff0f0f8, 0.5, 0.0);
    }

    panel.rect(20, 270, 70, 28, 0xff1a3a1a);
    panel.text("OK", 55, 279, 0xff44ff88, 0.5, 0.0);
    panel.rect(110, 270, 70, 28, 0xff3a1a1a);
    panel.text("SIL", 145, 279, 0xffff4444, 0.5, 0.0);

    c.getSubject().openUI(ui);
}
```

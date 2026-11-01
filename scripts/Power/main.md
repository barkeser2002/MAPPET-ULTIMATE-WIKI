# Power.js — main() (satır 1)

[← Power.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (p.getName() !== "Sylox") return;

    var s = p.getStates();

    s.setString("cps_active", "1");
    s.setString("cps_clicks", "0");
    s.setString("cps_time", "10");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(320, 220).anchor(0.5);
    click.rxy(0.5, 0.5).wh(120, 60).anchor(0.5).updateDelay(0);

    panel.rect(0, 0, 320, 220, 0xff101018);

    panel.text("GÜÇ TESTİ", 160, 15, 0xffffffff, 0.7, 0.0);

    panel.text("Vuruş Gücü: 0", 160, 45, 0xffff4444, 0.6, 0.0);
    panel.text("Süre: 10", 160, 70, 0xffffffff, 0.5, 0.0);

    panel.rect(100, 100, 120, 60, 0xffcc2222);
    panel.text("VURUŞ", 160, 130, 0xffffffff, 0.6, 0.0);

    p.openUI(ui);

    tick(c);
}
```

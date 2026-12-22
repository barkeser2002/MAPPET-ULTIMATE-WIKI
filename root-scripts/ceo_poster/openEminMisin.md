# ceo_poster.js — openEminMisin() (satır 382)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// "Emin misin?" — butonlarin yeri her seferinde degisir :)
function openEminMisin(c, p, sid)
{
    var ui = yeniUI(sid);
    var ters = Math.random() < 0.5;

    ui.label("§e§lEmin misin? :(").rx(0.5).y(60).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§7CEO cok uzuldu...").rx(0.5).y(78).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    ui.button("§a§lTamam ogrenecegim").id("evet").rx(0.5, ters ? 5 : -125).y(104).wh(120, 24).anchorX(0).background(0x003300);
    ui.button("§c§lEminim").id("eminim").rx(0.5, ters ? -125 : 5).y(104).wh(120, 24).anchorX(0).background(0x330000);

    p.openUI(ui);
    ses(p, "minecraft:entity.villager.ambient", 1.0, 1.4);
}
```

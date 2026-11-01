# HologramMenu.js — main() (satır 38)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getSubject();
    if (!player || !player.isPlayer()) return;
    if (!yetkiliMi(player)) { player.send("§c[E.N.S.] Yetkisiz erisim!"); return; }

    var kalkanAktif = mappet.get(CONFIG.kalkan_state) ? true : false;

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var kapat = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(720, 430).anchor(0.5);
    click.rxy(0.5, 0.5).wh(720, 430).anchor(0.5);
    kapat.rx(0.5, 338).ry(0.5, -207).wh(20, 20).tooltip("Kapat", 1);

    cizPanel(panel, kalkanAktif);
    player.openUI(ui);
}
```

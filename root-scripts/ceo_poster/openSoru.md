# ceo_poster.js — openSoru() (satır 363)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  SORU
// =====================================================================
function openSoru(c, p, sid)
{
    var ui = yeniUI(sid);

    var g = ui.graphics().rx(0.5, -36).y(10).wh(72, 84);
    g.rect(0, 0, 72, 84, 0xffe4ae39);
    g.image(POSTER_URL, 3, 3, 66, 78);

    ui.label("§6§l✦ ATHENA ✦").rx(0.5).y(104).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§fCEO'yu ogrenmek ister misin?").rx(0.5).y(122).w(260).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    ui.button("§a§l✔ Evet").id("evet").rx(0.5, -105).y(146).wh(100, 24).anchorX(0).background(0x003300);
    ui.button("§c§l✖ Hayir").id("hayir").rx(0.5, 5).y(146).wh(100, 24).anchorX(0).background(0x330000);

    p.openUI(ui);
    ses(p, "minecraft:block.note.pling", 1.0, 1.2);
}
```

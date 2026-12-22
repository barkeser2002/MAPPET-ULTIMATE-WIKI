# HologramByPolat.js — ekleAlan() (satır 250)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Etiket + metin kutusu (sayı girişi) ekler. x: yatay kayma, y: etiketin dikey konumu
function ekleAlan(ui, etiket, id, deger, x, y, ipucu)
{
    var l = ui.label(etiket);
    l.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y).wh(112, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    l.color(0xffffff);

    var k = ui.textbox(deger, 8).id(id);
    k.rxy(0.5, 0.5).rx(0.5, x).ry(0.5, y + 18).wh(112, 20).anchor(0.5, 0.5);
    k.tooltip(ipucu, 0);
}
```

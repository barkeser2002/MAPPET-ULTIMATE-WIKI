# KaranlikPortalPolat.js — krediYaz() (satır 312)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ekranın en üstünde, ortada kredi yazısı
function krediYaz(ui)
{
    var k = ui.label(KREDI_YAZISI);

    k.rx(0.5, -150).ry(0, 10).wh(300, 16);
    k.labelAnchor(0.5, 0.5);
    k.color(0xffd700).background(0x88000000);

    return k;
}
```

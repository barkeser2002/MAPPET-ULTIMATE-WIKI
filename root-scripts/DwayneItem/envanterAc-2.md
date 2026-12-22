# DwayneItem.js — envanterAc() (satır 247)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](envanterAc.md)

```javascript
    var ipucu = ui.label("Bir slota tıkla: eşya seçilir ve panel kapanır");

    ipucu.rx(0.5, -150).ry(0.5, 62).wh(300, 14);
    ipucu.labelAnchor(0.5, 0.5);
    ipucu.color(0x888888);

    var durumEtiketi = ui.label("").id("durum");

    durumEtiketi.rx(0.5, -150).ry(0.5, 80).wh(300, 14);
    durumEtiketi.labelAnchor(0.5, 0.5);

    var iptal = ui.button("İptal").id("iptal");

    iptal.rx(0.5, -50).ry(0.5, 100).wh(100, 20);

    p.openUI(ui);
}
```

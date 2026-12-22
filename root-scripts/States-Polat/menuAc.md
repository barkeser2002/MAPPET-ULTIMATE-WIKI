# States-Polat.js — menuAc() (satır 28)

[← States-Polat.js](index.md) · [← Master](../../wiki.md)

```javascript
function menuAc(c, oyuncu)
{
    var ui = mappet.createUI(c, "handler").background();

    var baslik = ui.label("States Kaldır").id("baslik");
    baslik.rx(0.5).ry(0.5, -50).wh(220, 20).anchorX(0.5).labelAnchor(0.5);

    var kendiBtn = ui.button("Kendininkini Kaldır").id("kendi_sil");
    kendiBtn.rx(0.5).ry(0.5, -15).wh(200, 26).anchorX(0.5);

    var herkesBtn = ui.button("Herkesinkini Kaldır").id("herkes_sil");
    herkesBtn.rx(0.5).ry(0.5, 20).wh(200, 26).anchorX(0.5);

    oyuncu.openUI(ui);
}
```

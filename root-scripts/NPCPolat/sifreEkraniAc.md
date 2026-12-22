# NPCPolat.js — sifreEkraniAc() (satır 391)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreEkraniAc(c)
{
    var player = c.getSubject();
    var ui = mappet.createUI(c, "sifreHandler").background();

    var baslik = ui.label("Sifre Girin");
    baslik.rxy(0.5, 0.5).ry(0.5, -45).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Bu sifreyi sadece bir kez girmen yeterli.");
    ipucu.rxy(0.5, 0.5).ry(0.5, -27).wh(260, 12).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    var kutu = ui.textbox("", 64).id("sifre_kutu");
    kutu.rxy(0.5, 0.5).ry(0.5, -8).wh(200, 20).anchor(0.5, 0.5);
    kutu.tooltip("Sifre", 0);
    kutu.updateDelay(100);

    var hata = ui.label("").id("sifre_hata");
    hata.rxy(0.5, 0.5).ry(0.5, 16).wh(260, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var giris = ui.button("Giris").id("sifre_giris");
    giris.rxy(0.5, 0.5).ry(0.5, 38).wh(100, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```

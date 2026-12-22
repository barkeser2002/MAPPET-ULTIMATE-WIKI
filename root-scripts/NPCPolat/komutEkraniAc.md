# NPCPolat.js — komutEkraniAc() (satır 2923)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  3) KOMUT EKRANI
// ---------------------------------------------------
function komutEkraniAc(c)
{
    var player = c.getSubject();
    var korumaAcik = String(player.getStates().getString(KEY_MODE)) === "koruma";

    var ui = mappet.createUI(c, "komutHandler").background();

    var baslik = ui.label("Bota Komut Ver");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var takip = ui.button("Takip Et!").id("takip");
    takip.rxy(0.5, 0.5).ry(0.5, -50).wh(200, 20).anchor(0.5, 0.5);

    var dur = ui.button("Dur!").id("dur");
    dur.rxy(0.5, 0.5).ry(0.5, -25).wh(200, 20).anchor(0.5, 0.5);

    var koruma = ui.toggle("Koruma!", korumaAcik).id("koruma");
    koruma.rxy(0.5, 0.5).wh(200, 20).anchor(0.5, 0.5);

    var isim = ui.textbox("", 32).id("hedef");
    isim.rxy(0.5, 0.5).ry(0.5, 30).wh(200, 20).anchor(0.5, 0.5);
    isim.tooltip("Saldırılacak oyuncunun ismi", 0);

    var saldir = ui.button("Saldır!").id("saldir");
    saldir.rxy(0.5, 0.5).ry(0.5, 55).wh(200, 20).anchor(0.5, 0.5);

    var beyaz = ui.button("Saldırmayacaklar").id("beyaz");
    beyaz.rxy(0.5, 0.5).ry(0.5, 85).wh(200, 20).anchor(0.5, 0.5);

    var asker = ui.button("Asker!").id("asker");
    asker.rxy(0.5, 0.5).ry(0.5, 110).wh(200, 20).anchor(0.5, 0.5);

    var rahat = ui.button("Rahat!").id("rahat");
    rahat.rxy(0.5, 0.5).ry(0.5, 135).wh(200, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 160).wh(200, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```

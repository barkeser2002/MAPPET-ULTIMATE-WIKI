# NPCPolat.js — beyazEkraniAc() (satır 3005)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  3b) SALDIRMAYACAKLAR EKRANI
// ---------------------------------------------------
function beyazEkraniAc(c)
{
    var player = c.getSubject();
    var ui = mappet.createUI(c, "beyazHandler").background();

    var baslik = ui.label("Saldırmayacak Kişiler");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var liste = ui.text(listeMetni(player)).id("liste");
    liste.rxy(0.5, 0.5).ry(0.5, -55).wh(200, 50).anchor(0.5, 0).textAnchor(0.5);

    var isim = ui.textbox("", 32).id("isim");
    isim.rxy(0.5, 0.5).ry(0.5, 20).wh(200, 20).anchor(0.5, 0.5);
    isim.tooltip("Saldırılmayacak kişinin ismi", 0);

    var ekle = ui.button("Ekle").id("ekle");
    ekle.rxy(0.5, 0.5).ry(0.5, 45).wh(200, 20).anchor(0.5, 0.5);

    var cikar = ui.button("Listeden Çıkar").id("cikar");
    cikar.rxy(0.5, 0.5).ry(0.5, 70).wh(200, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 95).wh(200, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```

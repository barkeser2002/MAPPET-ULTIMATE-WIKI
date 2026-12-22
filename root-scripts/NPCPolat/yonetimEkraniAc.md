# NPCPolat.js — yonetimEkraniAc() (satır 1718)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  1b) NPC YÖNETİM EKLEME (SAHİP + TAM YETKİLİLER)
// ---------------------------------------------------
function yonetimEkraniAc(c)
{
    var player = c.getSubject();

    if (!yonetimYetkisi(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "yonetimHandler").background();

    var baslik = ui.label("NPC Yönetim - Yetkili Kişiler");
    baslik.rxy(0.5, 0.5).ry(0.5, -80).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var liste = ui.text(yetkiMetni(c)).id("liste");
    liste.rxy(0.5, 0.5).ry(0.5, -55).wh(220, 50).anchor(0.5, 0).textAnchor(0.5);

    var isim = ui.textbox("", 32).id("isim");
    isim.rxy(0.5, 0.5).ry(0.5, 20).wh(220, 20).anchor(0.5, 0.5);
    isim.tooltip("Scripti kullanabilecek oyuncunun ismi", 0);

    var ekle = ui.button("Yetki Ver").id("ekle");
    ekle.rxy(0.5, 0.5).ry(0.5, 45).wh(220, 20).anchor(0.5, 0.5);

    var cikar = ui.button("Yetkiyi Al").id("cikar");
    cikar.rxy(0.5, 0.5).ry(0.5, 70).wh(220, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 95).wh(220, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```

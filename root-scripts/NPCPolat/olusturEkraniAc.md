# NPCPolat.js — olusturEkraniAc() (satır 1946)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  2) BOT OLUŞTURMA EKRANI
// ---------------------------------------------------
function olusturEkraniAc(c)
{
    var ui = mappet.createUI(c, "olusturHandler").background();

    var yazi = ui.label("Kaç adet bot üretmek istersin?");
    yazi.rxy(0.5, 0.5).ry(0.5, -30).wh(200, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    yazi.color(0xffffff).background(0x88000000);

    var kutu = ui.textbox("1", 3).id("adet");
    kutu.rxy(0.5, 0.5).wh(100, 20).anchor(0.5, 0.5);
    kutu.tooltip("1 - " + MAX_BOT + " arası bir sayı gir", 0);

    var buton = ui.button("Oluştur").id("onayla");
    buton.rxy(0.5, 0.5).ry(0.5, 30).wh(100, 20).anchor(0.5, 0.5);

    // Botu Düzenle: sahip + yetki verilen kişiler (ayarlar herkese ayrı kaydedilir)
    if (yetkiVar(c, c.getSubject()))
    {
        var duzenle = ui.button("Botu Düzenle").id("duzenle");
        duzenle.rxy(0.5, 0.5).ry(0.5, 55).wh(100, 20).anchor(0.5, 0.5);
    }

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 80).wh(100, 20).anchor(0.5, 0.5);

    c.getSubject().openUI(ui, true);
}
```

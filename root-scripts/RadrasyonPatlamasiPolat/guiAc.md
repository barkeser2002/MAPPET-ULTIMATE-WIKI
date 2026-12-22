# RadrasyonPatlamasiPolat.js — guiAc() (satır 215)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function guiAc(c, oyuncu, mesaj)
{
    var ui = mappet.createUI(c, "guiHandler").background();

    // Çerçeve + zemin
    ortala(ui.label(""), 0, 0, 244, 164).background(0xffc0303a);
    ortala(ui.label(""), 0, 0, 240, 160).background(0xf0121218);

    // Başlık şeridi
    ortala(ui.label(""), 0, -62, 240, 32).background(0xff4e0e15);
    var t = ortala(ui.label("§a§lZEHİRLİ PATLAMA"), 0, -68, 240, 14);
    t.labelAnchor(0.5, 0.5);
    var t2 = ortala(ui.label("§7Alan, bloklar ve oyuncular etkilenir"), 0, -54, 240, 12);
    t2.labelAnchor(0.5, 0.5);

    var e = ortala(ui.label("§7Patlama boyutu (1 - " + MAX_YARICAP + " blok)"), 0, -28, 220, 14);
    e.labelAnchor(0.5, 0.5);

    var kutu = ui.textbox(String(VARSAYILAN_YARICAP), 3).id("yaricap");
    ortala(kutu, 0, -8, 200, 20);
    kutu.tooltip("Yarıçap, en fazla " + MAX_YARICAP, 0);

    var d = ortala(ui.label(mesaj).id("durum"), 0, 16, 220, 14);
    d.labelAnchor(0.5, 0.5);

    var patlat = ui.button("§lPatlat").id("patlat");
    ortala(patlat, 0, 42, 200, 24);
    patlat.background(0x2e9e4f);

    var kapat = ui.button("Kapat").id("kapat");
    ortala(kapat, 0, 68, 200, 18);
    kapat.background(0x1e1e2c);

    oyuncu.openUI(ui, true);
}
```

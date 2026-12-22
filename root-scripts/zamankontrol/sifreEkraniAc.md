# zamankontrol.js — sifreEkraniAc() (satır 1821)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ŞİFRE EKRANI
// =====================================================================
function sifreEkraniAc(c, oyuncu)
{
    var ui = mappet.createUI(c, "handler").background();
    var B = { c: c, p: oyuncu, ui: ui, g: null };
    var g = ui.graphics();
    var gw = 260, gh = 150;

    function yer2(k, x, y, w, h) { k.rxy(0.5, 0.5).rx(0.5, x + w / 2 - gw / 2).ry(0.5, y + h / 2 - gh / 2).wh(w, h).anchor(0.5, 0.5); return k; }

    yer2(g, 0, 0, gw, gh);
    g.shadow(8, 8, gw - 16, gh - 16, argb(0, 180), argb(0, 0), 12);
    g.rect(0, 0, gw, gh, argb(C_ARKA, 250));
    g.gradient(0, 0, gw, 30, argb(0x1b1250, 255), argb(0x0a1030, 255));
    g.rect(0, 30, gw, 1, argb(C_ALTIN, 255));
    g.text("ZAMAN KİLİTLİ", 12, 11, argb(C_ALTIN, 255));

    // süs: küçük saat kadranı
    B.dunya = oyuncu.getWorld();
    B.g = g;
    saatCiz({ g: g, dunya: oyuncu.getWorld() }, gw - 26, 15, 9);

    var ipucu = ui.label("Bu şifreyi sadece bir kez girmen yeterli.");

    yer2(ipucu, 12, 42, gw - 24, 12);
    ipucu.color(C_SOLUK).labelAnchor(0.5, 0.5);

    var kutu2 = ui.textbox("", 40).id("sifre_kutu").tooltip("Şifre", 1);

    yer2(kutu2, 40, 62, gw - 80, 20);
    kutu2.updateDelay(100);

    var hata = ui.label("").id("sifre_hata");

    yer2(hata, 12, 88, gw - 24, 12);
    hata.color(0xff5555).labelAnchor(0.5, 0.5);

    var giris = ui.button("Kilidi Aç").id("sifre_giris");

    yer2(giris, 70, 108, gw - 140, 22);
    giris.background(0x5a3fd1);

    oyuncu.openUI(ui, true);
}
```

# trol.js — panelAc() (satır 384)

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](panelAc-2.md)

```javascript
// ---------------------------------------------------
//  2) TROL PANELİ
// ---------------------------------------------------
function panelAc(c, p)
{
    var hedefAd = stOku(p, K_HEDEF);

    if (hedefAd === "")
    {
        hedefEkraniAc(c, p);

        return;
    }

    var sekmeId = stOku(p, K_SEKME);
    var sekme = sekmeBul(sekmeId);
    var ui = mappet.createUI(c, "handler").background();
    var W = 360, H = 300, SOL = -180, UST = -150;

    var g = panelCizimi(ui, SOL, UST, W, H, "TROL PANELİ", sekme.argb);

    g.text("Hedef: " + hedefAd, W / 2, 40, 0xFFFFFF, 0.5, 0);

    // Sekme çubuğu: aktif sekmenin altına renkli çizgi
    for (var i = 0; i < SEKMELER.length; i++)
    {
        var sx = 10 + i * 69;
        var s = SEKMELER[i];

        if (s.id === sekme.id) g.rect(sx, 71, 66, 3, s.argb);

        var tb = ui.button(s.ad);

        tb.id("sek_" + s.id);
        tb.background(s.renk);
        tb.rx(0.5, SOL + sx).ry(0.5, UST + 52).wh(66, 18);
    }

    // Gövde: bu sekmenin trol butonları (2 sütun)
    var sira = 0;

    for (var t = 0; t < TROLLER.length; t++)
    {
        if (TROLLER[t].s !== sekme.id) continue;

        var col = sira % 2;
        var row = Math.floor(sira / 2);
        var b = ui.button(TROLLER[t].ad);

        b.id("t_" + TROLLER[t].k);
        b.background(sekme.renk);
        b.rx(0.5, SOL + 14 + col * 172).ry(0.5, UST + 82 + row * 26).wh(160, 22);

        sira++;
    }

    // Mesaj sekmesi: özel mesaj kutusu
    if (sekme.id === "mesaj")
    {
        g.text("Özel mesaj:", 14, 146, 0xF5E6C8, 0, 0);

        var kutu = ui.textbox();
```

# YaziStiliByPolat.js — guiAc() (satır 136)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function guiAc(c, p)
{
    var sec = "";

    try
    {
        sec = String(p.getStates().getString(K_STIL));

        if (sec === "null" || sec === "undefined") sec = "";
    }
    catch (e) { sec = ""; }

    var ui = mappet.createUI(c, "stilHandler").background().paused(false);

    panelCiz(ui, sec);

    // Baslik
    var baslik = ui.label("Hangi Yazı Stilini Seçersin?");

    yer(baslik, 0, 18, GUI_W, 14);
    baslik.color(0xFFFFFF);
    baslik.labelAnchor(0.5, 0.5);

    // Kart butonlari ve aciklamalari
    for (var i = 0; i < KARTLAR.length; i++)
    {
        var k = KARTLAR[i];
        var secili = (k.anahtar === sec);

        var b = ui.button((secili ? "▶ " : "") + k.ad).id(k.id);

        yer(b, 24, k.y + 6, GUI_W - 48, 18);
        b.background(argb(0xFF, secili ? k.renk : k.sonuk));

        var acik = ui.label(k.aciklama);

        yer(acik, 24, k.y + 28, GUI_W - 48, 12);
        acik.color(secili ? 0xFFFFFF : 0x9A9AAA);
        acik.labelAnchor(0.5, 0.5);
    }

    // Alt bilgi
    var alt = ui.label("Aktif: " + stilAdi(sec) + "   |   Menzil: " + MENZIL + " blok");

    yer(alt, 0, GUI_H - 14, GUI_W, 12);
    alt.color(0xB9A7A7);
    alt.labelAnchor(0.5, 0.5);

    p.openUI(ui, true);
}
```

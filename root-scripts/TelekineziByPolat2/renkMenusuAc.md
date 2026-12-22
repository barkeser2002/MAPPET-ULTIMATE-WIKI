# TelekineziByPolat2.js — renkMenusuAc() (satır 498)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](renkMenusuAc-2.md)

```javascript
function renkMenusuAc(c, p, mesaj)
{
    var aktif = aktifYuva(p);
    var r1 = renkInt(p, 1);
    var r2 = renkInt(p, 2);
    var secRenk = (aktif === 1) ? r1 : r2;
    var ui = mappet.createUI(c, "renkHandler").background();

    // Cerceve + zemin
    ortala(ui.label(""), 0, -8, 284, 244).background(0xff2b2b2b);
    ortala(ui.label(""), 0, -8, 280, 240).background(0xf0121218);

    // Baslik
    ortala(ui.label(""), 0, -112, 280, 24).background(0xff1e1e1e);
    yazi(ui, "§l§fTELEKINEZI RENKLERI", 0, -112, 280, 24);
    yazi(ui, "§7Iki renk secilir, telekinezide ikisi birden gorunur", 0, -93, 280, 12);

    // RENK 1 / RENK 2: buton kendi rengiyle boyanir, renk seridi butonun ustune gelir
    var y1 = ui.button(" ").id("yuva1");
    ortala(y1, -70, -68, 130, 24);
    y1.background(0xff000000 | r1);
    y1.tooltip("Renk 1", 0);

    var y2 = ui.button(" ").id("yuva2");
    ortala(y2, 70, -68, 130, 24);
    y2.background(0xff000000 | r2);
    y2.tooltip("Renk 2", 0);

    // Yazilar (her zaman beyaz, siyaha donmez)
    butonEtiketi(ui, (aktif === 1 ? "> " : "") + "RENK 1" + (aktif === 1 ? " <" : ""), -70, -68, 130, 24, r1);
    butonEtiketi(ui, (aktif === 2 ? "> " : "") + "RENK 2" + (aktif === 2 ? " <" : ""), 70, -68, 130, 24, r2);

    yazi(ui, "§7Secili: §fRenk " + aktif + " §7- asagidan bir renk sec", 0, -40, 280, 12);

    // Palet: her buton kendi rengiyle
    for (var i = 0; i < PALET.length; i++)
    {
        var sutun = i % 8;
        var satir = Math.floor(i / 8);
        var b = ui.button(" ").id("pal_" + i);
```

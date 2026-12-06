# test.js — durumOku() (satır 1039)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](durumOku-2.md)

```javascript
// =====================================================================
//  DURUM (UI STATE)
// =====================================================================
function durumOku(p) {
    var ayar = ayarlarAl(p);
    var app = stStr(p, "pc_app", "desktop");
    if (!appGecerli(app)) app = "desktop";

    var mailTab = stStr(p, "pc_mail_tab", "gelen");
    if (mailTab !== "gelen" && mailTab !== "giden" && mailTab !== "cop" && mailTab !== "yeni") mailTab = "gelen";

    var fileFolder = stStr(p, "pc_file_folder", "");
    var folderObj = dosyaBul(p, fileFolder);
    if (!folderObj || folderObj.tur !== "folder") fileFolder = "";

    var fileSec = stStr(p, "pc_file_sec", "");
    if (fileSec && !dosyaBul(p, fileSec)) fileSec = "";

    var paintAlet = stStr(p, "pc_paint_alet", "firca");
    if (paintAlet !== "firca" && paintAlet !== "silgi" && paintAlet !== "doldur" && paintAlet !== "cizgi" && paintAlet !== "secici") paintAlet = "firca";

    var paintRenk = stNum(p, "pc_paint_renk", 0xff1a1a1a);
    if (!paintRenk) paintRenk = 0xff1a1a1a;

    var paintFirca = stNum(p, "pc_paint_firca", 1);
    if (paintFirca !== 1 && paintFirca !== 2 && paintFirca !== 3) paintFirca = 1;

    var newsKat = stStr(p, "pc_news_kat", "Tumu");
    if (newsKat !== "Tumu" && newsKat !== "Sehir" && newsKat !== "Guvenlik" && newsKat !== "Ekonomi" && newsKat !== "Etkinlik" && newsKat !== "Sistem") newsKat = "Tumu";

    var ayarTab = stStr(p, "pc_ayar_tab", "Genel");
    if (ayarTab !== "Genel" && ayarTab !== "Gorunum" && ayarTab !== "Hesap" && ayarTab !== "Veriler" && ayarTab !== "Hakkinda") ayarTab = "Genel";

    var modal = stStr(p, "pc_modal", "");
    var modalTur = stStr(p, "pc_modal_tur", "klasor");

    var st = {
        app: app,
        ayar: ayar,
        tema: TEMALAR[ayar.tema],
```

# npcherobrinewhitegoku.js — openSquad() (satır 93)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openSquad-2.md)

```javascript
function openSquad(c, player, data) {
    var ui = mappet.createUI(c, "squadMenu").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff18385d | 0, 0xff0a1323 | 0);
    g.rect(0, 0, 392, 2, 0xff64caff | 0);
    g.rect(12, 70, 146, 151, 0xff111f34 | 0);
    g.rect(166, 70, 214, 151, 0xff142944 | 0);
    g.text("Herobrine Bot menüsü", 14, 11, 0xffeaf6ff | 0);
    g.text("MUHAFIZLAR", 20, 75, 0xff9cdaff | 0);
    g.text("TAKTİK EMİRLER", 174, 75, 0xff9cdaff | 0);
    statusLabel(ui, "squad_order", 14, 27, 364);
    statusLabel(ui, "squad_speed", 20, 198, 130);

    g.rect(12, 41, 368, 25, 0xff10243a | 0);
    var quick = quickSlots(data);
    for (var q = 0; q < quick.length; q++) {
        textButton(ui, "quick_" + q, QUICK_NAMES[quick[q]],
            14 + q * 87, 43, 82, 0xff203a62);
    }
    textButton(ui, "quick_settings", "Yuvaları Düzenle", 276, 43, 102, 0xff263553);

    for (var i = 0; i < 4; i++) {
        var y = 90 + i * 26;
        g.rect(18, y, 134, 24, (i % 2 === 0 ? 0xff1b3454 : 0xff172c49) | 0);
        g.rect(18, y, 2, 24, 0xff4c9ae4 | 0);
        g.text(NAMES[i], 25, y + 3, 0xffe0efff | 0);
        statusLabel(ui, "squad_hp_" + i, 25, y + 13, 120);
    }

    var buttons = [
        ["call", "Birliği Çağır"], ["recall", "Birliği Geri Çağır"],
        ["follow", "Beni Takip Et"], ["move", "Oraya Git"],
        ["guard", "Burayı Koru"], ["attack", "Hedefe Saldır"],
        ["retreat", "Geri Çekil"], ["hold", "Olduğun Yerde Kal"],
        ["patrol", "Devriye Kur"], ["rally", "Yanımda Toplan"],
        ["speed", "Hız Modunu Değiştir"], ["close", "Kapat"]
    ];

    for (var j = 0; j < buttons.length; j++) {
        textButton(ui, buttons[j][0], buttons[j][1],
```

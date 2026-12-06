# sessizbotgokuwhite.js — statsPanel() (satır 969)

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

```javascript
function statsPanel(c, player, data, field) {
    var hp = field === "hp";
    var ui = mappet.createUI(c, "statsHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff4d1e2a | 0, 0xff170c11 | 0);
    g.rect(0, 0, 392, 2, 0xffff637e | 0);
    g.text("CODEMAN / BİRLİK AYARLARI", 16, 15, 0xffffe9ee | 0);
    textButton(ui, "stat_hp", "Can", 16, 40, 176, hp ? 0xff9a4058 : 0xff502332);
    textButton(ui, "stat_damage", "Hasar", 200, 40, 176, hp ? 0xff502332 : 0xff9a4058);
    g.rect(16, 74, 360, 135, 0xff391923 | 0);
    g.text(hp ? "MAKSİMUM CAN" : "VURUŞ HASARI", 25, 86, 0xffffa1b0 | 0);
    g.text(squadStat(data, field) + " HP   /   " + (hp ? "1–200 HP" : "1–40 HP"),
        25, 108, 0xffffffff | 0);
    g.text(hp ? "Mevcut can yüzdesi korunur." : "Değer, bir sonraki vuruşta uygulanır.",
        25, 136, 0xffe5b8c1 | 0);

    var steps = [-10, -1, 1, 10];
    for (var i = 0; i < steps.length; i++) {
        var step = steps[i];
        textButton(ui, "adjust_" + field + "_" + i, (step > 0 ? "+" : "") + step,
            25 + i * 87, 172, 80, step > 0 ? 0xff713344 : 0xff502332);
    }
    textButton(ui, "stats_back", "Komuta Dön", 254, 224, 122, 0xff713344);
    player.openUI(ui);
}
```
